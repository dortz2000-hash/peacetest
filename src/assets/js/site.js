(function () {
    var toggle = document.querySelector('.main-nav-toggle');
    var links = document.getElementById('main-nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('.has-dropdown').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          var li = link.parentElement;
          li.classList.toggle('is-open');
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.social-bar')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }());
