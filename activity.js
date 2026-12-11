// Selah friends activity. Used by the app (index.html) and by the notification handler (sw.js).
// The server keeps no list of events: the phone compares what it sees now (GET /prayers) with what it saw last
// time, and turns the differences into inbox items. Inbox and snapshot live in the 'selah-state' cache.
(function () {
  const MILESTONES = [7, 30, 100, 365];
  const FILE = 'selah-inbox.json';
  const short = t => { t = String(t || ''); return t.length > 90 ? t.slice(0, 87).trimEnd() + '…' : t };
  const names = list => list.length <= 2 ? list.join(' and ') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;

  function snapshot(data) {
    const s = { mine: {}, fr: {} };
    for (const x of data.mine || []) s.mine[x.id] = { p: x.byc || [], a: x.answered || null };
    for (const f of data.friends || []) {
      const it = {};
      for (const x of f.items || []) it[x.id] = x.answered || null;
      s.fr[f.code] = { n: f.name, s: f.streak || 0, it };
    }
    return s;
  }

  // events between two snapshots; the first look only records a starting point
  function diff(prev, data, now = Date.now()) {
    const next = snapshot(data), ev = [];
    if (!prev) return { events: ev, snap: next };
    const nameOf = c => next.fr[c]?.n || prev.fr[c]?.n || 'A friend';
    for (const f of data.friends || []) {
      const was = prev.fr[f.code];
      if (!was) { ev.push({ id: 'f' + f.code, k: 'friend', t: now, title: `${f.name} is now your friend`, body: 'You can see each other in the Friends league and pray for each other.', go: 'league' }); continue }
      for (const x of f.items || []) {
        if (!(x.id in was.it) && !x.answered) ev.push({ id: 's' + x.id, k: 'share', t: x.t || now, title: `${f.name} shared a prayer request`, body: short(x.text), go: 'pwf' });
        else if (x.answered && !was.it[x.id]) ev.push({ id: 'a' + x.id, k: 'answered', t: now, title: `${f.name}’s prayer was answered!`, body: short(x.text) + ' \u00b7 Glory to God!', go: 'pwf' });
      }
      const m = MILESTONES.filter(n => (was.s || 0) < n && (f.streak || 0) >= n).pop();
      if (m) ev.push({ id: `k${f.code}${m}`, k: 'streak', t: now, title: `${f.name} reached a ${m}-day streak`, body: 'Cheer them on next time you see them!', go: 'league' });
    }
    for (const x of data.mine || []) {
      const old = prev.mine[x.id]; if (!old) continue;
      const fresh = (x.byc || []).filter(c => !old.p.includes(c));
      if (fresh.length) ev.push({ id: `p${x.id}${now}`, k: 'prayed', t: now, title: `${names(fresh.map(nameOf))} prayed for you`, body: short(x.text), go: 'pwf' });
    }
    return { events: ev, snap: next };
  }

  async function load(scope) {
    try { const r = await caches.match(new URL(FILE, scope).href); if (r) return await r.json() } catch {}
    return { items: [], seen: 0, snap: null, lg: null };
  }
  async function save(scope, box) {
    const cut = Date.now() - 30 * 864e5;
    box.items = box.items.filter(x => x.t > cut).sort((a, b) => b.t - a.t).slice(0, 40);
    try { const c = await caches.open('selah-state'); await c.put(new URL(FILE, scope).href, new Response(JSON.stringify(box), { headers: { 'Content-Type': 'application/json' } })) } catch {}
    return box;
  }
  // fetch, compare, store. Returns { box, events }.
  async function check(api, session, scope, extra) {
    const r = await fetch(api + '/prayers', { headers: { Authorization: 'Bearer ' + session } });
    if (!r.ok) { const e = new Error('activity ' + r.status); e.status = r.status; throw e }
    const data = await r.json();
    const box = await load(scope);
    const { events, snap } = diff(box.snap, data);
    if (extra) events.push(...extra(box, data));
    const known = new Set(box.items.map(x => x.id));
    const add = events.filter(x => !known.has(x.id));
    box.items = [...add, ...box.items]; box.snap = snap;
    await save(scope, box);
    return { box, events: add, data };
  }
  self.SELAH_ACT = { diff, snapshot, load, save, check, KINDS: ['share', 'prayed', 'answered'] };
})();
