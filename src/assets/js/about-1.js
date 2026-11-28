(function () {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.tl-entry, .tl-intro, .tl-end, .tl-cta').forEach(function (el) {
        el.classList.add('is-visible');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
      visible.forEach(function (entry, batchIndex) {
        var el = entry.target;
        el.style.transitionDelay = (batchIndex * 0.1) + 's';
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    document.querySelectorAll('.tl-intro, .tl-entry, #tl-end, #tl-cta').forEach(function (el) {
      observer.observe(el);
    });
  }());
