(function () {
  var toggle = document.querySelector('.theme-toggle');
  var root = document.documentElement;

  function current() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function apply(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }

  toggle.setAttribute('aria-pressed', String(current() === 'dark'));
  toggle.addEventListener('click', function () {
    apply(current() === 'dark' ? 'light' : 'dark');
  });
})();