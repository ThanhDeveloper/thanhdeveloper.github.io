import { h, icon, section } from '../lib/dom.js';

export function skills({ skills: { categories } }) {
  const group = ({ name, skills: items }) => h('div', { class: 'skill-group' },
    h('h4', {}, name),
    h('ul', { class: 'tags' }, items.map((skill) => h('li', { class: 'tag' }, skill.icon && icon(skill.icon), skill.name))));

  return section({ id: 'skills', title: 'Skills', intro: 'Tech stacks and tools I work with.' },
    categories.map((category) => h('div', { class: 'skill-category reveal' },
      h('h3', {}, category.name),
      h('ul', { class: 'highlights' }, category.highlights.map((text) => h('li', {}, text))),
      category.groups.map(group))));
}
