// Offline support for the app itself and the built-in KJV.
// Only this site's own files are cached. Bible text from YouVersion is never stored here:
// their rules allow re-use only within each response's Cache-Control window, which the browser handles.
const CACHE = 'selah-v11';
const FILES = ['./', 'index.html', 'install.html', 'config.js', 'kjv.json', 'manifest.webmanifest',
  'qrcode.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // leave the Bible API alone
  // network first for the page and config, so updates you upload reach phones; cache first for everything else
  if (e.request.mode === 'navigate' || /\/(index\.html|config\.js|manifest\.webmanifest)?$/.test(url.pathname)) {
    e.respondWith(fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res })
      .catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('index.html'))));
});
