/* AkariNeko – service worker (generowany przez narzedzia/build_web.py z sw_szablon.js; nie edytuj sw.js w web/).
   Pliki gry trafiają do pamięci przy pierwszym uruchomieniu → gra działa bez internetu.
   index.html i version.json: najpierw sieć (żeby widzieć aktualizacje), bez sieci z pamięci.
   Grafiki mają ?v=<wersja> w adresie, więc nowa wersja = nowe adresy = świeże pliki. */
const CACHE = 'akarineko-0.24.0';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'layout/asset_btn_01.png?v=0.24.0',
  'layout/asset_btn_02.png?v=0.24.0',
  'layout/asset_btn_03.png?v=0.24.0',
  'layout/asset_start_ilu.png?v=0.24.0',
  'layout/asset_title.png?v=0.24.0',
  'layout/assets.png?v=0.24.0',
  'layout/assets_house.png?v=0.24.0',
  'layout/assets_layout.js?v=0.24.0',
  'layout/ikony/favicon-32.png?v=0.24.0',
  'layout/ikony/icon-180.png?v=0.24.0',
  'layout/ikony/icon-192.png?v=0.24.0',
  'layout/ikony/icon-512-maskable.png?v=0.24.0',
  'layout/ikony/icon-512.png?v=0.24.0',
  'layout/mapa/btn.png?v=0.24.0',
  'layout/mapa/lamp.png?v=0.24.0',
  'layout/mapa/mapa_layout.js?v=0.24.0',
  'layout/mapa/plansza.png?v=0.24.0',
  'layout/mapa/star.png?v=0.24.0',
  'layout/mapa/star_glow.png?v=0.24.0',
  'layout/mapa/tlo.png?v=0.24.0',
  'layout/tab/tab_layout.js?v=0.24.0'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('akarineko-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const fresh = r.mode === 'navigate' || u.pathname.endsWith('/version.json') || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/');
  if (u.origin === location.origin && fresh) {
    e.respondWith(fetch(r).then(res => { if (r.mode === 'navigate' && res.ok) caches.open(CACHE).then(c => c.put('index.html', res.clone())); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
    return;
  }
  // fonty Google i reszta: z pamięci, w tle odświeżane
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') caches.open(CACHE).then(c => c.put(r, res.clone())); return res; }).catch(() => m);
    return m || net;
  }));
});
