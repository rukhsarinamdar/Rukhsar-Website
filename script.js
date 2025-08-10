// script.js
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Single-section navigation ---------- */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  function showSection(hash) {
    const target = hash || '#home';
    sections.forEach(sec => {
      sec.style.display = ('#' + sec.id === target) ? '' : 'none';
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === target));
  }

  // Initial view + respond to clicks/hash changes
  showSection(location.hash || '#home');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const hash = link.getAttribute('href');
      history.pushState(null, '', hash);
      showSection(hash);
    });
  });
  window.addEventLi
