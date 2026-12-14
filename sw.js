// Selah service worker
// - Offline support for the app itself and the built-in KJV (only this site's own files are cached;
//   Bible text from YouVersion is never stored here).
// - Daily notifications: the server sends an empty push at the reader's chosen time, and this file
//   builds the Verse of the Day or the streak reminder on the phone.
importScripts('config.js', 'votd.js', 'activity.js');

const CACHE = 'selah-v86';
const FILES = ['./', 'index.html', 'install.html', 'privacy.html', 'config.js', 'votd.js', 'prayers.js', 'kjv.json', 'manifest.webmanifest',
  'activity.js', 'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-700-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2', 'qrcode.js', 'hls.light.min.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
// pictures are saved too, but one that is missing (not uploaded yet) never stops an update
const ANIMALS = 'lion giraffe sheep penguin turtle rabbit fox owl elephant zebra bear monkey hippo rhino camel kangaroo crocodile horse cow pig goat dog cat chicken duck swan deer hedgehog squirrel llama otter badger mouse frog snail butterfly bee ladybird ox dove peacock leopard eagle flamingo parrot koala panda tiger'.split(' ');
const EXTRAS = ['art/splash.webp', 'art/mark.webp', 'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-600-normal.woff2', 'fonts/newsreader-latin-400-normal.woff2', 'fonts/newsreader-latin-400-italic.woff2', 'fonts/newsreader-latin-500-normal.woff2', 'pax/pax.webp', 'pax/pax-armour.webp', 'art/devil.webp', 'art/devil-bonked.webp', 'art/devil-runs.webp', 'art/shield.webp', 'art/chest-closed.webp', 'art/chest-open.webp', 'art/ark.webp', ...ANIMALS.flatMap(a => [`animals/${a}-m.webp`, `animals/${a}-f.webp`])];
const API = ((self.SELAH_CONFIG || {}).apiBase || '').replace(/\/$/, '');

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own cache, so a new version never mixes in older files
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    await Promise.all(EXTRAS.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'selah-state').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // leave the Bible API alone
  // Open instantly from this phone's copy. For the page and its small settings files, also fetch the newest copy in
  // the background (a quick "not changed" answer most of the time) so the next open is up to date. Big files such as
  // the Bible and fonts only change with a new version, and a new sw.js brings those (the page checks for it on open).
  const nav = e.request.mode === 'navigate', key = nav ? './' : e.request;
  const get = () => fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok && res.type === 'basic') { const c = res.clone(); caches.open(CACHE).then(x => x.put(key, c)) }
    return res;
  });
  if (nav || /\/(index\.html|config\.js|votd\.js|prayers\.js|activity\.js|manifest\.webmanifest)?$/.test(url.pathname)) {
    const net = get(); e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match(key, { ignoreSearch: true }).then(hit => hit || (nav ? caches.match('index.html') : null)).then(hit => hit || net)
      .catch(() => nav ? caches.match('index.html') : Response.error()));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || get()).catch(() => Response.error()));
});

/* ---------- notifications ---------- */
async function readState() {
  try { const r = await caches.match(new URL('selah-state.json', self.registration.scope).href); return r ? await r.json() : {} } catch { return {} }
}
const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

async function verseOfTheDay(st) {
  const ref = self.votdRef();
  if (API && st.verId && st.verId !== 'kjv') {
    try {
      const r = await fetch(`${API}/v1/bibles/${st.verId}/passages/${ref}?format=text`, { headers: { Accept: 'application/json' } });
      if (r.ok) { const d = await r.json(); if (d.content) return { text: String(d.content).replace(/\s+/g, ' ').trim(), ref: d.reference || ref, abbr: st.abbr || '' } }
    } catch {}
  }
  // built-in KJV (works offline)
  const res = (await caches.match('kjv.json', { ignoreSearch: true })) || await fetch('kjv.json');
  const kjv = await res.json();
  const [b, c, v] = ref.split('.'); const bi = self.SELAH_USFM.indexOf(b);
  return { text: kjv[bi][1][c - 1][v - 1], ref: `${kjv[bi][0]} ${c}:${v}`, abbr: 'KJV' };
}

async function showDaily() {
  const st = await readState();
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  const dist = t => { if (!t) return 1e9; const [h, m] = t.split(':').map(Number); const d = Math.abs(h * 60 + m - mins); return Math.min(d, 1440 - d) };
  const goalMet = st.date === localDate(now) && (st.todayXp || 0) >= (st.goal || 20);
  const opts = { icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'selah-daily', renotify: true };

  if (st.remindTime && dist(st.remindTime) < dist(st.verseTime) && !goalMet) {
    const left = Math.max(1, (st.goal || 20) - (st.date === localDate(now) ? (st.todayXp || 0) : 0));
    const title = st.streak ? `Your ${st.streak}-day streak is in danger!` : 'Pax is waiting for you';
    const body = st.streak
      ? `The devil is sneaking around… You're ${left} XP from today's goal. ${left <= 10 ? 'One chapter is enough to stop him.' : 'A chapter and a few verses will stop him.'}`
      : `Read a little today and start a streak. You're ${left} XP from today's goal.`;
    return self.registration.showNotification(title, { ...opts, body, data: { url: './' } });
  }
  const v = await verseOfTheDay(st);
  return self.registration.showNotification(`Verse of the Day · ${v.ref}`, { ...opts, body: `${v.text}${v.abbr ? ` (${v.abbr})` : ''}`, data: { url: './#votd' } });
}

// Pushes carry no content. A push near the reader's reminder time is the daily one; any other push means
// something happened among their friends, so the phone asks the server what's new and shows that.
async function onPush() {
  const st = await readState();
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  const near = t => { if (!t) return false; const [h, m] = t.split(':').map(Number); const d = Math.abs(h * 60 + m - mins); return Math.min(d, 1440 - d) <= 20 };
  const daily = near(st.verseTime) || near(st.remindTime);
  let shown = false;
  if (API && st.session && st.act && Object.values(st.act).some(Boolean)) {
    try {
      const { events } = await self.SELAH_ACT.check(API, st.session, self.registration.scope);
      const push = events.filter(x => st.act[x.k]);
      if (push.length) {
        const one = push.length === 1;
        await self.registration.showNotification(one ? push[0].title : `${push.length} new from your friends`, {
          body: one ? push[0].body : push.slice(0, 3).map(x => x.title).join(' \u00b7 '),
          icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'selah-friends', renotify: true, data: { url: './#activity' } });
        shown = true;
      }
    } catch {}
  }
  if (daily || !shown) return showDaily();
}
self.addEventListener('push', e => e.waitUntil(onPush()));

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope)) { c.navigate(target).catch(() => {}); return c.focus() }
    return self.clients.openWindow(target);
  }));
});
