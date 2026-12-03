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

// ===== Email: copy address on click =====
// mailto: does nothing when the visitor has no default mail app, so also copy
// the address and say so. The link still opens a mail app when there is one.
const toast = document.createElement('div');
toast.className = 'toast';
toast.setAttribute('role', 'status');
document.body.appendChild(toast);
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = Object.assign(document.createElement('textarea'), { value: text });
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok ? Promise.resolve() : Promise.reject();
}

document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
  a.addEventListener('click', () => {
    const email = a.getAttribute('href').slice(7);
    copyText(email)
      .then(() => showToast(`Email copied: ${email}`))
      .catch(() => showToast(email));
  });
});
