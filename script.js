'use strict';

// CURSOR
const cur = document.querySelector('.cursor');
const curF = document.querySelector('.cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  if (cur) { cur.style.transform = `translate(${mx - 4}px, ${my - 4}px)`; }
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  if (curF) { curF.style.transform = `translate(${fx - 16}px, ${fy - 16}px)`; }
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a, button, input').forEach(el => {
  el.addEventListener('mouseenter', () => { cur && cur.classList.add('big'); });
  el.addEventListener('mouseleave', () => { cur && cur.classList.remove('big'); });
});

// SCROLL REVEAL
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// COUNTER
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const to = +el.dataset.to;
    let cur = 0;
    const dur = 1800;
    const step = to / (dur / 16);
    const t = setInterval(() => {
      cur = Math.min(cur + step, to);
      el.textContent = Math.floor(cur);
      if (cur >= to) clearInterval(t);
    }, 16);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.num-val').forEach(el => countObs.observe(el));

// HERO CARD ANIMATION
const heroEl = document.getElementById('heroNum');
const heroFill = document.getElementById('heroFill');
if (heroEl) {
  const cardObs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    let n = 0;
    const target = 350;
    const t = setInterval(() => {
      n = Math.min(n + 7, target);
      heroEl.textContent = n;
      heroFill.style.width = (n / target * 100) + '%';
      if (n >= target) clearInterval(t);
    }, 18);
    cardObs.disconnect();
  }, { threshold: 0.4 });
  cardObs.observe(document.querySelector('.hero-card') || document.querySelector('.card'));
}

// FAQ
function toggleFaq(el) {
  const isOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-row.open').forEach(r => r.classList.remove('open'));
  if (!isOpen) el.classList.add('open');
}

// SLIDER
function onSlider() {
  const v = +document.getElementById('slider').value;
  document.getElementById('sliderCr').textContent = v + ' קרדיטים';
  document.getElementById('sliderPrice').textContent = (v * 0.09).toFixed(2) + ' ₪';
}

// NAV SCROLL STYLE
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) nav.style.borderBottomColor = window.scrollY > 20 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)';
});
