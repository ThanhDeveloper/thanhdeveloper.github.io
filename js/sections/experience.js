import { h, section } from '../lib/dom.js';
import { formatPeriod } from '../lib/format.js';

export function experience({ experience: { experience: roles }, projects }) {
  const item = (role) => {
    const built = projects.projects.filter((project) => project.companyId === role.id);
    return h('li', { class: 'role reveal' },
      h('p', { class: 'role__period eyebrow' }, role.start ? formatPeriod(role.start, role.end) : 'Freelance'),
      h('div', { class: 'role__body' },
        h('div', { class: 'role__head' },
          role.logo && h('img', { class: 'role__logo', src: role.logo, alt: '', width: 48, height: 48, loading: 'lazy' }),
          h('div', {},
            h('h4', { class: 'role__title' }, role.company),
            h('p', { class: 'role__position' }, role.position))),
        h('p', { class: 'meta' }, [role.location, role.clients?.length > 0 && `Clients: ${role.clients.join(', ')}`].filter(Boolean).join(' · ')),
        h('p', { class: 'role__summary' }, role.summary),
        role.highlights?.length > 0 && h('ul', { class: 'highlights role__highlights' }, role.highlights.map((text) => h('li', {}, text))),
        built.length > 0 && h('p', { class: 'role__projects meta' },
          'Projects:',
          built.map((project) => h('a', { class: 'text-link', href: `#project-${project.id}` }, project.name)))));
  };

  const group = (type, title) => {
    const members = roles.filter((role) => role.type === type);
    return members.length > 0 && h('div', { class: 'role-group' },
      h('h3', { class: 'subheading' }, title),
      h('ol', {}, members.map(item)));
  };

  return section({ id: 'experience', title: 'Experience', intro: 'Where I’ve worked and who I’ve built for.' },
    group('employment', 'Full-time'),
    group('freelance', 'Freelance'));
}
