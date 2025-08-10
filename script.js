// Simple contact form handler (demo only)
document.addEventListener('DOMContentLoaded', function() {
  // Single-section navigation
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main > section');
  function showSection(hash) {
    sections.forEach(sec => {
      if ('#' + sec.id === hash) {
        sec.style.display = '';
      } else {
        sec.style.display = 'none';
      }
    });
  }
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const hash = this.getAttribute('href');
      showSection(hash);
      window.location.hash = hash;
      // Highlight active menu
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
  // Highlight home by default
  navLinks.forEach(l => l.classList.remove('active'));
  if (navLinks[0]) navLinks[0].classList.add('active');
  // Show home by default
  showSection('#home');

  // Contact form handler
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = form.querySelector('input[name="name"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const message = form.querySelector('textarea[name="message"]').value.trim();
      if (!name || !email || !message) {
  alert('All fields are required. Please provide your name, email address, and message to proceed.');
        return;
      }
  alert('Thank you for contacting me. Your message has been received and I will get back to you soon.');
      form.reset();
    });
  }
});
