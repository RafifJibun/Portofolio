// ===== SCROLL: Active nav link highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observerOptions = { threshold: 0.4 };

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));


// ===== FADE-IN ON SCROLL =====
// Semua elemen dengan class .fade-in akan muncul pelan-pelan saat di-scroll ke sana
const fadeElements = document.querySelectorAll(
  '.about-text, .about-card, .skill-card, .project-card, .contact-item'
);

fadeElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
});

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target); // Cukup sekali saja
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));


// ===== NAV: tambah background solid saat scroll =====
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.1)';
  } else {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.07)';
  }
});


// ===== SKILL CARD: tooltip level on click (mobile friendly) =====
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('click', () => {
    const level = card.getAttribute('data-level');
    // Buat efek ripple kecil
    card.style.borderColor = 'rgba(192,57,43,0.6)';
    setTimeout(() => {
      card.style.borderColor = '';
    }, 600);
  });
});