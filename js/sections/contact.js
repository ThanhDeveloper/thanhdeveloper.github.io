import { h, icon, link, section } from '../lib/dom.js';
import { resumeActions } from './resume-actions.js';

export function contact({ profile }, { resume }) {
  const actions = resumeActions(resume);

  return section({ id: 'contact', title: 'Contact' },
    h('p', { class: 'contact__lead' }, profile.contactMessage),
    h('div', { class: 'button-row' },
      h('a', { class: `button ${resume ? '' : 'button--primary'}`, href: `mailto:${profile.email}` }, icon('i-mail'), 'Send an email'),
      h('button', { type: 'button', class: 'button', 'data-copy': profile.email }, icon('i-copy'), h('span', { 'aria-live': 'polite' }, 'Copy email')),
      actions),
    h('ul', { class: 'contact__list' }, profile.social.map((item) => h('li', {},
      link(item.url, { class: 'contact__link' },
        icon(item.icon),
        h('span', {}, h('span', { class: 'contact__label' }, item.label), h('span', { class: 'contact__handle' }, item.handle)),
        icon('i-arrow-up-right'))))));
}
