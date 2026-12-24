/* Ledgerwise — scroll reveal. No external requests. Respects reduced motion. */
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    var sel = 'main .callout, main .card, main .steps > li, main > .wrap > h2, main details, main .nextrow a, main .cards, main .band';
    var els = [].slice.call(document.querySelectorAll(sel));
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var toReveal = [];
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      // Only pre-hide elements that are clearly below the fold — avoids any flash for visible content.
      if (r.top > vh * 0.88) { el.classList.add('pre'); toReveal.push(el); }
    });
    if (!toReveal.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    toReveal.forEach(function (el) { io.observe(el); });
  } catch (err) { /* fail open: content stays visible */ }
})();

/* Sidebar menu toggle (mobile hamburger). No deps. */
(function () {
  var body = document.body;
  var btn = document.getElementById('menuBtn');
  var scrim = document.getElementById('scrim');
  function close() { body.classList.remove('menu-open'); if (btn) btn.setAttribute('aria-expanded', 'false'); }
  if (btn) btn.addEventListener('click', function () {
    var open = body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  if (scrim) scrim.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

/* Scroll progress bar. */
(function () {
  var fill = document.getElementById('scrollbarFill');
  if (!fill) return;
  var h = document.documentElement;
  function upd() {
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? Math.min(100, (h.scrollTop || document.body.scrollTop) / max * 100) : 0;
    fill.style.width = p.toFixed(1) + '%';
  }
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();

/* Register service worker for offline (no-op off https/localhost). */
if ('serviceWorker' in navigator) {
  addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
