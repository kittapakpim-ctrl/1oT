// Sticky header and mobile navigation
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const progressBar = document.querySelector('.scroll-progress span');
const sectionRail = document.querySelectorAll('.rail-dot');
const heroArt = document.querySelector('.hero-art');
const trackedSections = ['top', 'about', 'projects', 'future'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollableHeight ? (window.scrollY / scrollableHeight) * 100 : 0}%`;

  const currentSection = trackedSections.reduce((active, id) => {
    const section = document.getElementById(id);
    return section && window.scrollY + window.innerHeight * 0.35 >= section.offsetTop ? id : active;
  }, 'top');
  sectionRail.forEach((dot, index) => dot.classList.toggle('active', trackedSections[index] === currentSection));

  if (heroArt && !reduceMotion && window.scrollY < window.innerHeight) {
    heroArt.style.transform = `translateY(${window.scrollY * 0.08}px)`;
  }
}, { passive: true });

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.counter').forEach((counter) => animateCounter(counter));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 900;
  const startedAt = performance.now();

  const update = (now) => {
    const progress = Math.min((now - startedAt) / duration, 1);
    counter.textContent = String(Math.floor(progress * target));
    if (progress < 1) requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
}
