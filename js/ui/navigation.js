import { h } from '../lib/dom.js';

/** Builds the menu from data, skipping sections that were not rendered. */
export function initNavigation(items) {
  const header = document.querySelector('.header');
  const nav = document.getElementById('nav');
  const list = document.getElementById('nav-list');
  const toggle = document.getElementById('nav-toggle');

  const available = items.filter((item) => document.getElementById(item.id));
  list.replaceChildren(...available.map((item) => h('li', {}, h('a', { class: 'nav__link', href: `#${item.id}` }, item.label))));

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  list.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener('click', (event) => { if (isOpen() && !header.contains(event.target)) setOpen(false); });
  header.addEventListener('focusout', (event) => { if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false); });
  window.matchMedia('(min-width: 64rem)').addEventListener('change', () => setOpen(false));

  // Highlight the section under the header.
  const sections = available.map((item) => document.getElementById(item.id));
  let queued = false;
  const update = () => {
    queued = false;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const line = window.innerHeight * 0.3;
    const current = atEnd ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= line);
    for (const anchor of list.querySelectorAll('a')) {
      if (anchor.hash === `#${current?.id}`) anchor.setAttribute('aria-current', 'true');
      else anchor.removeAttribute('aria-current');
    }
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
}
