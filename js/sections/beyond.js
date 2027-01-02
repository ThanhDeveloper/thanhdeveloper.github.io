import { h, section, textLink } from '../lib/dom.js';

/** Closing note about work outside engineering. Deliberately left out of the menu. */
export function beyond({ profile }) {
  if (!profile.beyond) return null;
  const { title, summary, links } = profile.beyond;

  return section({ id: 'beyond', title },
    h('p', { class: 'beyond__summary' }, summary),
    h('div', { class: 'beyond__channels' }, links.map((item) => textLink(item.url, item.label))));
}
