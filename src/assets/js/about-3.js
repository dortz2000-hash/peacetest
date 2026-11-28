(function () {
    var overlay = document.getElementById('modal-contact');
    if (!overlay) return;

    function openModal() {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.getElementById('btn-get-involved').addEventListener('click', openModal);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.classList.contains('modal-close')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }());
