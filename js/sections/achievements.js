import { h, icon, section, textLink } from '../lib/dom.js';
import { formatDate } from '../lib/format.js';

/** Awards and honours. The section is omitted until data/achievements.json has entries. */
export function achievements({ achievements: { achievements: items } }) {
  if (items.length === 0) return null;

  return section({ id: 'achievements', title: 'Achievements', intro: 'Awards and honours.' },
    h('ul', { class: 'credentials' }, items.map((item) => h('li', { class: 'credential' },
      h('span', { class: 'credential__mark', 'aria-hidden': 'true' },
        item.image ? h('img', { src: item.image, alt: '', width: 44, height: 44, loading: 'lazy' }) : icon('i-award')),
      h('div', { class: 'credential__body' },
        h('h3', { class: 'credential__name' }, item.title),
        h('p', { class: 'meta' }, [item.type, item.issuer, item.date && formatDate(item.date)].filter(Boolean).join(' · ')),
        item.description && h('p', { class: 'meta' }, item.description),
        item.url && h('p', { class: 'credential__links' }, textLink(item.url, 'Details', item.title)))))));
}
