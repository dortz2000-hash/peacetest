const imgs = document.querySelectorAll('.parallax-img');
  const panels = document.querySelectorAll('.parallax-sticky');

  // How far the image may travel, as a fraction of its own height. Must stay
  // under the slack created by scale(1.14) — that is 7% above and below.
  const TRAVEL = 0.05;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smallScreen  = window.matchMedia('(max-width: 700px)');

  function onScroll() {
    // On phones the CSS holds the image still; leave its transform alone.
    if (reduceMotion.matches || smallScreen.matches) return;
    panels.forEach((panel, i) => {
      const img = imgs[i];
      if (!img) return;

      // Measure the section, not the sticky panel. Once a sticky element
      // pins to top:0 its own rect stops moving, which freezes the effect.
      const block = panel.closest('.season-block') || panel;
      const rect = block.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      // 0 as the section enters from the bottom, 1 as it leaves past the top.
      const span = rect.height + window.innerHeight;
      let progress = (window.innerHeight - rect.top) / span;
      progress = Math.min(Math.max(progress, 0), 1);

      // Centre the travel on zero so the image sits central mid-section
      // instead of being pushed permanently downwards.
      const nudge = (progress - 0.5) * 2 * (img.offsetHeight * TRAVEL);
      img.style.transform = 'scale(1.14) translateY(' + nudge.toFixed(1) + 'px)';
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Lightbox
  (function () {
    var lightbox   = document.getElementById('lightbox');
    var lbImg      = document.getElementById('lightbox-img');
    var lbCap      = document.getElementById('lightbox-caption');
    var lbClose    = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    var lbPrev     = document.getElementById('lightbox-prev');
    var lbNext     = document.getElementById('lightbox-next');
    var lbCount    = document.getElementById('lightbox-counter');
    var lastOpener = null;
    if (!lightbox) return;

    var items = [].slice.call(document.querySelectorAll('.masonry-item'));
    var current = -1;

    function show(index) {
      if (!items.length) return;
      // wrap around at both ends
      current = (index + items.length) % items.length;
      var item = items[current];
      var img  = item.querySelector('img');
      var cap  = item.querySelector('.masonry-caption');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : '';
      if (lbCount) lbCount.textContent = (current + 1) + ' / ' + items.length;
      lastOpener = item;
      // a single image needs no arrows
      var many = items.length > 1;
      if (lbPrev) lbPrev.hidden = !many;
      if (lbNext) lbNext.hidden = !many;
    }

    function openLightbox(item) {
      show(items.indexOf(item));
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    items.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });

    if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
    if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });

    // swipe left/right on touch devices
    var touchX = null;
    lightbox.addEventListener('touchstart', function (e) {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(function () { lbImg.src = ''; }, 300);
      if (lastOpener) { lastOpener.focus(); lastOpener = null; }
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); show(current - 1); }
    });
  }());

  // CTA Modals
  (function () {
    function openModal(id) {
      var overlay = document.getElementById(id);
      if (!overlay) return;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.getElementById('btn-contact').addEventListener('click', function () { openModal('modal-contact'); });

    // CTAs inside the activity modals: swap that dialog for the contact form
    // rather than stacking one modal on top of another.
    document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.activity-modal-viewport.active').forEach(function (vp) {
          vp.classList.remove('active');
        });
        document.body.style.overflow = '';
        openModal('modal-contact');
      });
    });
    document.getElementById('btn-find-us').addEventListener('click', function () { openModal('modal-map'); });

    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay || e.target.classList.contains('modal-close')) {
          closeModal(overlay);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(function (overlay) {
          closeModal(overlay);
        });
      }
    });
  }());

  // Activity modals
  (function () {
    var lastOpener = null;

    function openActivityModal(id) {
      var vp = document.getElementById(id);
      if (!vp) return;
      vp.classList.add('active');
      document.body.style.overflow = 'hidden';
      var closeBtn = vp.querySelector('.activity-modal-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeActivityModal(vp) {
      vp.classList.remove('active');
      document.body.style.overflow = '';
      if (lastOpener) { lastOpener.focus(); lastOpener = null; }
    }

    document.querySelectorAll('[data-activity-modal]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        lastOpener = trigger;
        openActivityModal(trigger.getAttribute('data-activity-modal'));
      });
    });

    document.querySelectorAll('.activity-modal-viewport').forEach(function (vp) {
      vp.addEventListener('click', function (e) {
        if (e.target === vp || e.target.classList.contains('activity-modal-close')) {
          closeActivityModal(vp);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.activity-modal-viewport.active').forEach(function (vp) {
          closeActivityModal(vp);
        });
      }
    });
  }());

  // Festival announcement — shows once per visit, and only until the event.
  (function () {
    // 22 August 2026, end of day. After this the modal never opens again and
    // the whole block can be deleted without touching anything else.
    var EVENT_ENDS = new Date(2026, 7, 22, 23, 59, 59);
    var SEEN_KEY   = 'po-festival-2026-08';

    var overlay = document.getElementById('festival-overlay');
    if (!overlay) return;
    if (new Date() > EVENT_ENDS) return;

    var card    = document.getElementById('festival-card');
    var closeBtn= document.getElementById('festival-close');
    var dismiss = document.getElementById('festival-dismiss');
    var poster  = document.getElementById('festival-poster-img');
    var opener  = null;

    // Drop the poster column cleanly if the image is missing.
    if (poster) {
      poster.addEventListener('error', function () { card.classList.add('no-poster'); });
      if (poster.complete && poster.naturalWidth === 0) card.classList.add('no-poster');
    }

    var seen;
    try { seen = sessionStorage.getItem(SEEN_KEY); } catch (e) { seen = null; }
    if (seen) return;

    function close() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
      setTimeout(function () { overlay.hidden = true; }, 350);
      if (opener && opener.focus) opener.focus();
    }

    function open() {
      opener = document.activeElement;
      overlay.hidden = false;
      // next frame, so the transition actually runs
      requestAnimationFrame(function () {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (dismiss)  dismiss.addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('active')) close();
    });

    // Keep focus inside the dialog while it is open.
    overlay.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !overlay.classList.contains('active')) return;
      var f = overlay.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Let the page paint first so it does not feel like an ambush.
    setTimeout(open, 900);
  }());
