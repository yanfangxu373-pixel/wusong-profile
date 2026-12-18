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

(function () {
  var el = document.querySelector('.typing-text');
  if (!el) return;
  var lines = [
    'AI Agent 应用开发工程师',
    '6 年 Java 后端 · 全栈交付',
    '确定性优先，模型兜底',
    '把模型能力放进可控、可审计的工程边界'
  ];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = lines[0];
    return;
  }
  var li = 0, ci = lines[0].length, deleting = true;
  function tick() {
    var line = lines[li];
    ci += deleting ? -1 : 1;
    el.textContent = line.slice(0, ci);
    var delay = deleting ? 32 : 78;
    if (!deleting && ci === line.length) { delay = 2300; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; li = (li + 1) % lines.length; delay = 420; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 2300);
})();

(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.card, .repo, .essay');

  function countUp(card) {
    var nums = card.querySelectorAll('[data-count]');
    nums.forEach(function (n) {
      var end = parseInt(n.dataset.count, 10);
      if (reduced || end <= 0) { n.textContent = String(end); return; }
      var start = null, dur = 900;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        n.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      }
      n.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  if (reduced || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.stat-card').forEach(countUp);
    return;
  }

  targets.forEach(function (t) { t.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      if (entry.target.classList.contains('readme')) {
        entry.target.querySelectorAll('.stat-card').forEach(countUp);
      }
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach(function (t) { io.observe(t); });
})();