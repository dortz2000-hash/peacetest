/* ── Anchor nav: active section tracking ── */
  (function () {
    var navLinks = document.querySelectorAll('.anchor-nav-link');
    var sectionIds = ['who-we-are', 'our-story'];
    var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    function setActive(id) {
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
      });
    }

    // Track which sections are currently intersecting; always highlight the topmost
    var visible = new Set();
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          visible.add(entry.target.id);
        } else {
          visible.delete(entry.target.id);
        }
      });
      // Highlight topmost visible section (preserve document order)
      var active = sectionIds.find(function (id) { return visible.has(id); });
      if (active) setActive(active);
    }, { rootMargin: '-84px 0px -40% 0px', threshold: 0 });

    sections.forEach(function (s) { sectionObserver.observe(s); });

    // Set first link active on load
    setActive(sectionIds[0]);
  }());

  /* ── Trustee bio expand/collapse (row-based) ── */
  (function () {
    function getRowCards(card) {
      var row = card.dataset.row;
      return document.querySelectorAll('.trustee-card[data-row="' + row + '"]');
    }

    function openRow(rowCards) {
      rowCards.forEach(function (c) {
        c.querySelector('.trustee-bio').classList.add('is-open');
        var btn = c.querySelector('.trustee-toggle');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.toggle-label').textContent = 'Read less';
        btn.querySelector('.toggle-icon').textContent = '−';
      });
    }

    function closeRow(rowCards) {
      rowCards.forEach(function (c) {
        c.querySelector('.trustee-bio').classList.remove('is-open');
        var btn = c.querySelector('.trustee-toggle');
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('.toggle-label').textContent = 'Read more';
        btn.querySelector('.toggle-icon').textContent = '+';
      });
    }

    document.querySelectorAll('.trustee-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.trustee-card');
        var rowCards = getRowCards(card);
        var isOpen = card.querySelector('.trustee-bio').classList.contains('is-open');
        if (isOpen) {
          closeRow(rowCards);
        } else {
          openRow(rowCards);
        }
      });
    });
  }());
