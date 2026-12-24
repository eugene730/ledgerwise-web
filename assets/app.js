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
