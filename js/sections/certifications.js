import { h, icon, link, section, textLink } from '../lib/dom.js';
import { formatDate, isPast } from '../lib/format.js';

/** Filters appear only when there is enough to filter. */
const FILTER_THRESHOLD = 6;
const GROUPS = [
  { type: 'certification', title: 'Certifications' },
  { type: 'course', title: 'Course certificates' },
];

function credential(item) {
  const expired = item.expirationDate && isPast(item.expirationDate);
  const fact = (label, value, className) => value && h('div', {}, h('dt', {}, label), h('dd', { class: className }, value));

  return h('li', { class: 'credential', 'data-category': item.category },
    h('span', { class: 'credential__mark', 'aria-hidden': 'true' },
      item.image ? h('img', { src: item.image, alt: '', width: 44, height: 44, loading: 'lazy' }) : icon(item.icon ?? 'i-award')),
    h('div', { class: 'credential__body' },
      h('h4', { class: 'credential__name' }, item.name),
      h('p', { class: 'meta' }, item.issuer),
      h('dl', { class: 'credential__facts' },
        fact('Issued', item.issueDate && formatDate(item.issueDate)),
        fact(expired ? 'Expired' : 'Expires', item.expirationDate && formatDate(item.expirationDate)),
        fact('ID', item.credentialId, 'credential__id')),
      (item.credentialUrl || item.file) && h('p', { class: 'credential__links' },
        item.credentialUrl && textLink(item.credentialUrl, 'Verify', item.name),
        item.file && textLink(item.file, 'View PDF', item.name))));
}

export function certifications({ certifications: data }) {
  const items = [...data.certifications].sort((a, b) =>
    Number(b.featured ?? false) - Number(a.featured ?? false) || (b.issueDate ?? '').localeCompare(a.issueDate ?? ''));
  if (items.length === 0) return null;

  const groups = GROUPS.map(({ type, title }) => {
    const members = items.filter((item) => item.type === type);
    return members.length > 0 && h('div', { class: 'credential-group' },
      h('h3', { class: 'subheading' }, title),
      h('ul', { class: 'credentials' }, members.map(credential)));
  }).filter(Boolean);

  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].sort();
  const status = h('p', { class: 'visually-hidden', role: 'status' });
  let filters = null;

  if (items.length >= FILTER_THRESHOLD && categories.length > 1) {
    const button = (label, value) => h('button', { type: 'button', class: 'filter', 'data-filter': value, 'aria-pressed': String(value === '') }, label);
    filters = h('div', { class: 'filters', role: 'group', 'aria-label': 'Filter by category' },
      button('All', ''), categories.map((category) => button(category, category)));

    filters.addEventListener('click', (event) => {
      const selected = event.target.closest('[data-filter]');
      if (!selected) return;
      const { filter } = selected.dataset;
      for (const other of filters.children) other.setAttribute('aria-pressed', String(other === selected));

      let count = 0;
      for (const group of groups) {
        let visible = 0;
        for (const card of group.querySelectorAll('.credential')) {
          card.hidden = filter !== '' && card.dataset.category !== filter;
          if (!card.hidden) visible += 1;
        }
        group.hidden = visible === 0;
        count += visible;
      }
      status.textContent = `${count} credential${count === 1 ? '' : 's'} shown`;
    });
  }

  return section({ id: 'certifications', title: 'Certifications', intro: 'Professional certifications and completed courses.' },
    filters, status, groups,
    data.archiveUrl && h('p', { class: 'more' },
      link(data.archiveUrl, { class: 'button' }, icon('i-award'), 'View all certificate files')));
}
