// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// ===== Scroll reveal =====
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Active navigation highlight =====
const links = [...navLinks.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// ===== Back-to-top button =====
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Placeholder links (GitHub, LinkedIn, demos) =====
// Replace the href in index.html with a real URL and the alert disappears.
document.querySelectorAll('a.placeholder').forEach(a => a.addEventListener('click', ev => {
  if (!a.getAttribute('href').startsWith('http')) {
    ev.preventDefault();
    alert('Add your ' + a.dataset.name + ' URL in index.html.');
  }
}));

// ===== Contact form validation =====
const form = document.getElementById('form');
const status = document.getElementById('status');
function check(id, msg, test) {
  const f = document.getElementById(id);
  const ok = test(f.value.trim());
  f.classList.toggle('bad', !ok);
  f.setAttribute('aria-invalid', !ok);
  document.getElementById('e-' + id).textContent = ok ? '' : msg;
  return ok;
}
form.addEventListener('submit', ev => {
  ev.preventDefault();
  const results = [
    check('name', 'Enter your name.', v => v.length > 1),
    check('email', 'Enter a valid email address.', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
    check('subject', 'Enter a subject.', v => v.length > 2),
    check('message', 'Write a message of at least 10 characters.', v => v.length >= 10)
  ];
  if (results.includes(false)) { status.textContent = 'Fix the highlighted fields.'; return; }
  // No backend: open the visitor's email app. Swap for fetch() to Formspree/Netlify later.
  const d = new FormData(form);
  const body = encodeURIComponent(d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')');
  window.location.href = 'mailto:nahsor1906@gmail.com?subject=' + encodeURIComponent(d.get('subject')) + '&body=' + body;
  status.textContent = 'Opening your email app to send the message.';
});

document.getElementById('year').textContent = new Date().getFullYear();
