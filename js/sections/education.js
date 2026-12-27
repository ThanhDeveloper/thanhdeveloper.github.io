import { h, icon, section } from '../lib/dom.js';

export function education({ education: { education: items } }) {
  if (items.length === 0) return null;

  return section({ id: 'education', title: 'Education' },
    h('ul', { class: 'education' }, items.map((item) => h('li', { class: 'education__item' },
      icon('i-graduation-cap'),
      h('div', {},
        h('h3', { class: 'role__title' }, item.degree),
        h('p', {}, item.institution),
        h('p', { class: 'eyebrow' }, [item.start, item.end].filter(Boolean).join(' – ')))))));
}
