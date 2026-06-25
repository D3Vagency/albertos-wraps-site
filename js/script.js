// Nav scroll state
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Hamburger
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');
toggle.addEventListener('click', () => {
  const open = toggle.classList.toggle('open');
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    toggle.classList.remove('open');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

// Form validation
const form = document.getElementById('consultForm');
const fSuccess = document.getElementById('fSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('fname');
  const nameErr = document.getElementById('fnameErr');
  if (!name.value.trim()) {
    nameErr.textContent = 'Please enter your name.';
    valid = false;
  } else {
    nameErr.textContent = '';
  }

  const email = document.getElementById('femail');
  const emailErr = document.getElementById('femailErr');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Please enter a valid email.';
    valid = false;
  } else {
    emailErr.textContent = '';
  }

  if (valid) {
    form.reset();
    fSuccess.style.display = 'block';
    setTimeout(() => { fSuccess.style.display = 'none'; }, 6000);
  }
});
