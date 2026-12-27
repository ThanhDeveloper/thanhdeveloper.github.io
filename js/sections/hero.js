import { h, icon, link } from '../lib/dom.js';
import { resumeActions } from './resume-actions.js';

export function hero({ profile, projects, experience }, { resume }) {
  const { avatar } = profile;
  const countries = new Set(experience.experience.flatMap((role) => role.clients ?? []));
  const stats = [
    [profile.yearsOfExperience, 'Years of experience'],
    [projects.projects.length, 'Projects'],
    [countries.size, 'Client countries'],
  ];

  return h('section', { id: 'home', class: 'hero', 'aria-labelledby': 'home-title' },
    h('div', { class: 'container' },
      h('div', { class: 'hero__grid' },
        h('img', { class: 'hero__portrait', src: avatar.src, alt: avatar.alt, width: avatar.width, height: avatar.height, fetchpriority: 'high' }),
        h('div', { class: 'hero__content' },
          h('p', { class: 'hero__name' }, 'Hello, I’m ', h('strong', {}, profile.name)),
          h('p', { class: 'hero__name hero__role' }, profile.role),
          h('h1', { id: 'home-title', class: 'hero__headline' }, profile.headline),
          h('p', { class: 'hero__intro' }, profile.intro),
          h('div', { class: 'hero__actions button-row' },
            resumeActions(resume),
            !resume && h('a', { class: 'button button--primary', href: '#contact' }, 'Get in touch', icon('i-arrow-right'))),
          h('div', { class: 'hero__social' },
            profile.social.map((item) => link(item.url, { class: 'icon-button', 'aria-label': item.label, title: item.label }, icon(item.icon))),
            h('span', { class: 'hero__location meta' }, icon('i-map-pin'), profile.location)))),
      h('dl', { class: 'hero__stats' },
        stats.map(([value, label]) => h('div', { class: 'stat' }, h('dt', {}, label), h('dd', {}, String(value)))))));
}
