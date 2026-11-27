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

  // --- snoopy chases woodstock across the page ---
  var dog = document.querySelector('[data-snoopy]');
  var dogSvg = dog && dog.querySelector('svg');
  if (dog && dogSvg) {
    dog.setAttribute('role', 'button');
    dog.setAttribute('tabindex', '0');
    dog.setAttribute('aria-label', 'Snoopy chases Woodstock');

    var chaseTimer = null;
    function stopChase() {
      clearTimeout(chaseTimer);
      dog.classList.remove('is-chasing');
    }
    function chase() {
      if (dog.classList.contains('is-chasing')) return;
      var rect = dogSvg.getBoundingClientRect();
      var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
      var w = rect.width || 138;
      var unitsPerPx = dogSvg.viewBox.baseVal.width / w;
      // distance, in SVG units, from the sprite to just past the right edge of the window
      var d = (vw - rect.left + w) * unitsPerPx;
      if (!isFinite(d) || d <= 0) d = 400;
      // every run is a little different
      var dur = 4.2 + Math.random() * 1.6;          // 4.2s to 5.8s
      var amp = 9 + Math.random() * 10;              // flight height in svg units
      dog.style.setProperty('--d', d + 'px');
      dog.style.setProperty('--amp', amp + 'px');
      dog.style.setProperty('--dur', dur + 's');
      dog.classList.add('is-chasing');
      // safety net in case animationend never fires (reduced motion, hidden tab)
      chaseTimer = setTimeout(stopChase, dur * 1000 + 800);
    }
    dog.addEventListener('animationend', function (e) {
      if (e.animationName === 'chase') stopChase();
    });
    dog.addEventListener('click', chase);
    dog.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chase(); }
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
