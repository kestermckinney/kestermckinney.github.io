(function () {
  var saved;
  try { saved = localStorage.getItem('site-theme'); } catch (e) {}
  var theme = saved === 'dark' || saved === 'light' ? saved : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme-toggle');
    if (!button) return;
    function update() {
      var dark = document.documentElement.dataset.theme === 'dark';
      if (!button.classList.contains('theme-toggle-icon')) button.textContent = dark ? 'Light mode' : 'Dark mode';
      button.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    button.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('site-theme', next); } catch (e) {}
      update();
    });
    update();
  });
}());
