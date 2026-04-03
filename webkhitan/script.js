function initScrollReveal() {
  const sections = document.querySelectorAll('.section, .card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -80px 0px' });

  sections.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

function activateInvitation() {
  const btn = document.getElementById('open-invitation');
  const content = document.getElementById('content');

  if (!btn || !content) return;

  btn.addEventListener('click', () => {
    content.scrollIntoView({ behavior: 'smooth', block: 'start' });
    btn.style.opacity = '0';
    btn.style.pointerEvents = 'none';
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  activateInvitation();
});