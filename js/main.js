/* ===========================
   Navigation
   =========================== */
const navbar    = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ===========================
   Active Nav Link
   =========================== */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ===========================
   Scroll Fade-In Observer
   =========================== */
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
fadeEls.forEach(el => observer.observe(el));

/* ===========================
   Newsletter Form
   =========================== */
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn   = form.querySelector('button');
    if (!input.value) return;

    btn.textContent = 'Subscribed!';
    btn.disabled = true;
    btn.style.background = '#2d7a2d';
    input.value = '';

    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.disabled = false;
      btn.style.background = '';
    }, 3500);
  });
});

/* ===========================
   Smooth scroll for hash links
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===========================
   Parallax hero background
   =========================== */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
}

/* ===========================
   Book cover tilt on mouse move
   =========================== */
const bookCover = document.querySelector('.book-cover');
if (bookCover) {
  const wrap = bookCover.parentElement;
  wrap.addEventListener('mousemove', e => {
    const rect = wrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const rx = (e.clientY - cy) / rect.height * 6;
    const ry = (cx - e.clientX) / rect.width  * 12;
    bookCover.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry - 8}deg)`;
  });
  wrap.addEventListener('mouseleave', () => {
    bookCover.style.transform = 'perspective(800px) rotateY(-8deg) rotateX(2deg)';
  });
}

/* ===========================
   Excerpt expand/collapse
   =========================== */
const excerptToggle = document.querySelector('.excerpt-toggle');
if (excerptToggle) {
  const excerptBody = document.querySelector('.excerpt-body');
  excerptToggle.addEventListener('click', () => {
    const expanded = excerptBody.classList.toggle('expanded');
    excerptToggle.textContent = expanded ? 'Show Less' : 'Continue Reading Chapter One →';
  });
}

/* ===========================
   Counter animation
   =========================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

const counters = document.querySelectorAll('[data-target]');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));
