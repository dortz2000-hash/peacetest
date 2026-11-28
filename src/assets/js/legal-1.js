(function () {
    var navLinks = document.querySelectorAll('.anchor-nav-link');
    var sections = [];
    navLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (section) sections.push(section);
    });
    if (!sections.length || !('IntersectionObserver' in window)) return;

    function setActive(id) {
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
      });
    }

    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      for (var i = 0; i < sections.length; i++) {
        if (visible.has(sections[i].id)) {
          setActive(sections[i].id);
          break;
        }
      }
    }, { rootMargin: '-100px 0px -55% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
    setActive(sections[0].id);
  }());
