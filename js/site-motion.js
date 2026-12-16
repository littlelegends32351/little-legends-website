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

/* Virtual Tour: Kash & Pixie guided gallery (existing site photos only) */
(function () {
  var triggers = document.querySelectorAll('[data-virtual-tour]');
  if (!triggers.length) return;
  var IMG = 'https://legendschildcare.com/images/';
  var slides = [
    { img: 'kash-pixie-together.jpg', title: 'Welcome to the Loft', cap: 'Kash the lion cub and Pixie the ladybug, together in the Loft lobby.', guide: '<strong>Kash &amp; Pixie:</strong> Hi, Legend family! Come look around the Loft with us.' },
    { img: 'mural-lobby.jpg', title: 'Our Lobby Mural', cap: 'Our lobby mural, the first thing your little legend sees.', guide: '<strong>Kash:</strong> This is where every Legend day begins.' },
    { img: 'lobby-wide-front-desk.jpg', title: 'Lobby &amp; Front Desk', cap: 'Our lobby and front desk.', guide: '<strong>Pixie:</strong> Families are welcomed right here at the front desk.' },
    { img: 'classroom-camera-1.jpg', title: 'Circle Time &amp; Reading Corner', cap: 'Parent camera view: circle time and reading corner.', guide: '<strong>Kash:</strong> A classroom view families can see on camera.' },
    { img: 'dramatic-play-camera.jpg', title: 'Dramatic Play Area', cap: 'Parent camera view: dramatic play area.', guide: '<strong>Pixie:</strong> Room to pretend, imagine, and play.' },
    { img: 'infant-room-camera.jpg', title: 'Infant Room', cap: 'Parent camera view: infant room. Diaper changing areas are blacked out on camera for your child\u2019s privacy.', guide: '<strong>Kash:</strong> Our littlest Legends have their own room.' },
    { img: 'lobby-mural-sign.jpg', title: 'Our Mural, Up Close', cap: 'Our Little Legends mural, up close.', guide: '<strong>Pixie:</strong> Thanks for touring with us! Your next step is below.' }
  ];
  var overlay = document.createElement('div');
  overlay.className = 'vt-overlay';
  overlay.innerHTML =
    '<div class="vt-card" role="dialog" aria-modal="true" aria-labelledby="vt-title">' +
    '<div class="vt-head"><img class="vt-guide-avatar" src="' + IMG + 'kash-pixie-together.jpg" alt="Kash the lion cub and Pixie the ladybug">' +
    '<div class="vt-bubble" id="vt-guide" aria-live="polite"></div>' +
    '<button type="button" class="vt-close" aria-label="Close virtual tour">&times;</button></div>' +
    '<h2 id="vt-title" class="section-title" style="margin:0 0 12px">Take a <span class="w-pink">Virtual Tour</span></h2>' +
    '<div class="vt-stage"><span class="vt-count"></span>' +
    '<button type="button" class="vt-nav vt-prev" aria-label="Previous tour stop">&#8249;</button>' +
    '<img class="vt-photo" alt="">' +
    '<button type="button" class="vt-nav vt-next" aria-label="Next tour stop">&#8250;</button>' +
    '<div class="vt-caption" aria-live="polite"><h3></h3><p></p></div></div>' +
    '<div class="vt-thumbs" role="tablist" aria-label="Tour stops"></div>' +
    '<div class="vt-cta"><a class="btn vt-interest" target="_blank" rel="noopener">Join the Interest List</a>' +
    '<a class="btn blue vt-ask">Ask About Tours</a></div></div>';
  document.body.appendChild(overlay);
  var photo = overlay.querySelector('.vt-photo'),
      capTitle = overlay.querySelector('.vt-caption h3'),
      capText = overlay.querySelector('.vt-caption p'),
      guide = overlay.querySelector('#vt-guide'),
      count = overlay.querySelector('.vt-count'),
      thumbs = overlay.querySelector('.vt-thumbs'),
      idx = 0, lastFocus = null;
  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'vt-thumb'; b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Tour stop ' + (i + 1) + ': ' + s.title.replace(/&amp;/g, '&'));
    b.innerHTML = '<img src="' + IMG + s.img + '" alt="" loading="lazy"><span>' + s.title + '</span>';
    b.addEventListener('click', function () { show(i); });
    thumbs.appendChild(b);
  });
  function show(i) {
    idx = (i + slides.length) % slides.length;
    var s = slides[idx];
    photo.src = IMG + s.img;
    photo.alt = s.cap.replace(/<[^>]+>/g, '');
    capTitle.innerHTML = s.title;
    capText.innerHTML = s.cap;
    guide.innerHTML = s.guide;
    count.textContent = (idx + 1) + ' / ' + slides.length;
    Array.prototype.forEach.call(thumbs.children, function (t, j) {
      t.setAttribute('aria-current', j === idx ? 'true' : 'false');
    });
    var active = thumbs.children[idx];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function open(trigger) {
    lastFocus = trigger;
    overlay.querySelector('.vt-interest').href = trigger.getAttribute('data-interest-href');
    overlay.querySelector('.vt-ask').href = trigger.getAttribute('data-ask-href');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    show(0);
    overlay.querySelector('.vt-close').focus();
  }
  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  triggers.forEach(function (t) { t.addEventListener('click', function () { open(t); }); });
  overlay.querySelector('.vt-close').addEventListener('click', close);
  overlay.querySelector('.vt-prev').addEventListener('click', function () { show(idx - 1); });
  overlay.querySelector('.vt-next').addEventListener('click', function () { show(idx + 1); });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'Tab') {
      var f = overlay.querySelectorAll('button, a[href]');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var touchX = null;
  overlay.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  overlay.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
})();
