(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  var revealTargets = document.querySelectorAll(
    '.section-title,.card,.feature-card,.step,.testimonial-card,.faq-item,' +
    '.split > *,.quote-banner,.refer-promo,.legend-scholar-section,.form-card,' +
    '.age-tile,.occasional-tile,.scholar-orb-btn,.legend-scholar-home,' +
    '.meals-banner,.welcome-flow,.free-guide,.waitlist-cta-panel,.site-panel,.parent-panel'
  );
  if ('IntersectionObserver' in window) {
    var groups = new Map();
    revealTargets.forEach(function (el) {
      var parent = el.parentElement;
      var index = groups.get(parent) || 0;
      groups.set(parent, index + 1);
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', Math.min(index, 5) * 70 + 'ms');
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  var parallax = Array.prototype.slice.call(document.querySelectorAll(
    '.hero-art img,.split img,.card > img'
  ));
  if (!parallax.length || window.innerWidth < 641) return;
  var ticking = false;
  function updateParallax() {
    var middle = window.innerHeight / 2;
    parallax.forEach(function (img) {
      var rect = img.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      var offset = Math.max(-6, Math.min(6, (middle - (rect.top + rect.height / 2)) * 0.012));
      img.style.setProperty('--parallax-y', offset.toFixed(1) + 'px');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(updateParallax); }
  }, { passive: true });
  window.addEventListener('resize', updateParallax, { passive: true });
  updateParallax();
})();
