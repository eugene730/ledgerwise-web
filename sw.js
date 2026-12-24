/* Ledgerwise service worker — offline support. Network-first for pages, cache-first for assets. */
const CACHE = 'ledgerwise-v1';
const ASSETS = [
  './','index.html','recovery-facts.html','scams.html','scam-checker.html',
  'what-to-do.html','report.html','faq.html','contact.html','about.html',
  'privacy.html','terms.html','404.html',
  'assets/styles.css','assets/app.js','assets/favicon.svg',
  'assets/inter-latin.woff2','assets/inter-latin-ext.woff2',
  'assets/img/hero.jpg','assets/img/people-working.jpg',
  'assets/img/banner-facts.jpg','assets/img/banner-scams.jpg',
  'assets/img/banner-steps.jpg','assets/img/banner-faq.jpg','assets/img/banner-contact.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
        .catch(() => caches.match(e.request).then(m => m || caches.match('404.html') || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(c => c || fetch(e.request).then(r => {
      const cc = r.clone(); caches.open(CACHE).then(x => x.put(e.request, cc)); return r;
    }))
  );
});
