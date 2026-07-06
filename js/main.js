/* =========================================================
   IRON GYM BRNO — main.js
   ========================================================= */

/* ---- Nav: scrolled class ---- */
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ---- Nav: active link ---- */
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0].split('/').pop() || 'index.html';
    if (href === path) link.classList.add('active');
  });
})();

/* ---- Mobile hamburger ---- */
(function () {
  const btn    = document.querySelector('.nav__hamburger');
  const drawer = document.querySelector('.nav__mobile');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.classList.remove('open');
    drawer.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));
})();

/* ---- Scroll reveal ---- */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

/* ---- Contact form validation ---- */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const validate = field => {
    const group = field.closest('.form-group');
    const val   = field.value.trim();
    let ok = true;
    if (field.hasAttribute('required') && !val) ok = false;
    if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) ok = false;
    group.classList.toggle('has-error', !ok);
    return ok;
  };

  form.querySelectorAll('.form-input, .form-textarea').forEach(f => {
    f.addEventListener('blur', () => validate(f));
    f.addEventListener('input', () => { if (f.closest('.form-group').classList.contains('has-error')) validate(f); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allOk = true;
    form.querySelectorAll('.form-input, .form-textarea').forEach(f => { if (!validate(f)) allOk = false; });
    if (!allOk) return;

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'ODESILAM...';

    setTimeout(() => {
      form.reset();
      const s = document.getElementById('form-success');
      if (s) s.classList.add('visible');
      btn.disabled = false;
      btn.textContent = 'ODESLAT ZPRAVU';
    }, 900);
  });
})();
