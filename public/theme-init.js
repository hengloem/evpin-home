(function () {
  try {
    var saved = localStorage.getItem('evpin_home_theme');
    var resolved = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.style.colorScheme = resolved;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'light' ? '#f6f8f6' : '#0a0a0a');
  } catch (e) {}
})();
