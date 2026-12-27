import { h, section } from '../lib/dom.js';

export function about({ profile }) {
  return section({ id: 'about', title: 'About' },
    h('div', { class: 'prose' }, profile.about.map((paragraph) => h('p', {}, paragraph))),
    h('h3', { class: 'subheading about__subheading' }, 'Industry experience'),
    h('ul', { class: 'industries' }, profile.industries.map((item) => h('li', {},
      h('h4', {}, item.name),
      h('p', {}, item.summary)))),
    h('p', { class: 'meta about__languages' },
      `Languages: ${profile.languages.map(({ name, level }) => `${name} (${level.toLowerCase()})`).join(', ')}`));
}
