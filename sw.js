/* Ledgerwise service worker. Network-first & always-revalidate so updates show
   immediately when online; cached copies are used only as an offline fallback. */
const CACHE = 'ledgerwise-v4';
const ASSETS = [
  './','index.html','recovery-facts.html','scams.html','scam-checker.html',
  'what-to-do.html','report.html','faq.html','glossary.html','contact.html','about.html',
  'privacy.html','terms.html','404.html',
  'assets/styles.css','assets/app.js','assets/favicon.svg',
  'assets/inter-latin.woff2','assets/inter-latin-ext.woff2',
  'assets/img/hero.jpg','assets/img/people-working.jpg',
  'assets/img/banner-facts.jpg','assets/img/banner-scams.jpg',
  'assets/img/banner-steps.jpg','assets/img/banner-faq.jpg','assets/img/banner-contact.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(m => m || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
