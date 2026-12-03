// ===== Dark/light theme toggle =====
const root = document.documentElement;
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ===== Typing effect =====
const roles = [
  'Software Developer',
  'Java & Angular Developer',
  'Healthcare Systems Integrator',
  'Problem Solver',
];
const typedEl = document.getElementById('typed');
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 80); }
  else if (!deleting) { deleting = true; setTimeout(type, 1600); }
  else if (c > 0) { c--; setTimeout(type, 40); }
  else { deleting = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
}
type();

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.section').forEach((s) => { s.classList.add('reveal'); io.observe(s); });

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
