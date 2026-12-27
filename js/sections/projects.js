import { h, icon, link, section, textLink } from '../lib/dom.js';

export function projects({ projects: data, experience }) {
  const companies = new Map(experience.experience.map((role) => [role.id, role.company]));
  const meta = (project) => [companies.get(project.companyId), project.domain].filter(Boolean).join(' · ');
  const team = (project) => (project.role || project.teamSize) && h('p', { class: 'meta' },
    [project.role, project.teamSize && `Team of ${project.teamSize}`].filter(Boolean).join(' · '));
  const tags = (project) => h('ul', { class: 'tags', 'aria-label': 'Technologies' },
    project.tech.map((name) => h('li', { class: 'tag' }, name)));
  const links = (project) => (project.repoUrl || project.demoUrl) && h('p', { class: 'project-links' },
    project.repoUrl && textLink(project.repoUrl, 'Source', project.name),
    project.demoUrl && textLink(project.demoUrl, 'Live demo', project.name));

  const card = (project) => h('li', { id: `project-${project.id}`, class: 'project-card reveal' },
    h('p', { class: 'eyebrow' }, meta(project)),
    h('h4', { class: 'project-title' }, project.name),
    team(project),
    h('p', { class: 'project-card__summary' }, project.summary),
    tags(project),
    links(project));

  const row = (project) => h('li', { id: `project-${project.id}`, class: 'project-row reveal' },
    h('div', {}, h('h4', {}, project.name), h('p', { class: 'eyebrow' }, meta(project))),
    h('div', { class: 'project-row__body' }, h('p', {}, project.summary), team(project), tags(project), links(project)));

  const featured = data.projects.filter((project) => project.featured);
  const others = data.projects.filter((project) => !project.featured);

  return section({ id: 'projects', title: 'Projects', intro: data.intro },
    featured.length > 0 && [h('h3', { class: 'subheading' }, 'Featured'), h('ul', { class: 'featured' }, featured.map(card))],
    others.length > 0 && h('div', { class: 'project-list' },
      h('h3', { class: 'subheading' }, 'More work'),
      h('ul', {}, others.map(row))),
    data.moreUrl && h('p', { class: 'more' },
      link(data.moreUrl, { class: 'button' }, icon('b-github'), 'More projects on GitHub')));
}
