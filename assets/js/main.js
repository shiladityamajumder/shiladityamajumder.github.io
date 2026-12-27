'use strict';
// Header: a line appears once the page moves, and the current section is marked.
const head = document.querySelector('.top');
const links = [...document.querySelectorAll('.top nav a')];
const parts = links.map((a) => document.querySelector(a.getAttribute('href')));
function mark() {
  head.classList.toggle('on', scrollY > 8);
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  let now = -1;
  parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.4) now = i; });
  if (end && scrollY > 8) now = parts.length - 1;
  links.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
addEventListener('scroll', mark, { passive: true });
mark();

// Phone menu: opens under the header, closes on a choice, on Escape or on a tap outside.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const show = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => show(!nav.classList.contains('open')));
nav.addEventListener('click', () => show(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { show(false); menu.focus(); } });
addEventListener('pointerdown', (e) => { if (!head.contains(e.target)) show(false); });

// Copy buttons for the email address and the phone number.
document.querySelectorAll('.copy').forEach((button) => {
  let timer;
  const say = (text) => { button.textContent = text; clearTimeout(timer); timer = setTimeout(() => { button.textContent = 'Copy'; }, 2000); };
  button.addEventListener('click', () => {
    try { navigator.clipboard.writeText(button.dataset.copy).then(() => say('Copied'), () => say('Not copied')); } catch (e) { say('Not copied'); }
  });
});
