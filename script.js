// Cats react when you pet them, and the sun/moon button flips the theme.
// Everything else works with JS off (the theme then follows the system setting).
(function () {
  var root = document.documentElement;

  // --- theme toggle ---
  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // --- pet the cats ---
  var cats = document.querySelectorAll('[data-cat]');
  Array.prototype.forEach.call(cats, function (wrap) {
    wrap.setAttribute('role', 'button');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-label', 'pet the cat');

    function pet() {
      if (wrap.classList.contains('is-jumping')) return;
      wrap.classList.add('is-jumping');
      var heart = document.createElement('span');
      heart.className = 'cat-heart';
      wrap.appendChild(heart);
      setTimeout(function () {
        wrap.classList.remove('is-jumping');
        if (heart.parentNode) heart.parentNode.removeChild(heart);
      }, 900);
    }

    wrap.addEventListener('click', pet);
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pet(); }
    });
  });
})();
