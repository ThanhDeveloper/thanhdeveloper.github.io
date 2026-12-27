/** Small DOM helpers. Content is always inserted as text, never as HTML. */
const SPRITE = 'assets/icons/sprite.svg';
const SVG_NS = 'http://www.w3.org/2000/svg';

export function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

/** Icon from the sprite. Ids start with "b-" (brand, filled) or "i-" (interface, outlined). */
export function icon(id) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', id.startsWith('i-') ? 'icon icon--line' : 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `${SPRITE}#${id}`);
  svg.append(use);
  return svg;
}

export const isExternal = (url) => /^https?:\/\//.test(url);

export function link(url, props, ...children) {
  const external = isExternal(url);
  return h('a', { href: url, target: external && '_blank', rel: external && 'noopener noreferrer', ...props }, ...children);
}

/** Inline text link with an outward arrow. `context` completes the label for screen readers. */
export function textLink(url, label, context) {
  return link(url, { class: 'text-link' },
    label,
    context && h('span', { class: 'visually-hidden' }, ` for ${context}`),
    icon('i-arrow-up-right'));
}

/** Standard section frame: heading column on the left, content on the right. */
export function section({ id, title, intro }, ...children) {
  return h('section', { id, class: 'section', 'aria-labelledby': `${id}-title` },
    h('div', { class: 'container section__grid' },
      h('header', { class: 'section__header' },
        h('h2', { id: `${id}-title`, class: 'section__title' }, title),
        intro && h('p', { class: 'section__intro' }, intro)),
      h('div', { class: 'section__content' }, ...children)));
}
