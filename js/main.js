import { h } from './lib/dom.js';
import { loadContent } from './lib/data.js';
import { resolveResume } from './lib/resume.js';
import { hero } from './sections/hero.js';
import { about } from './sections/about.js';
import { experience } from './sections/experience.js';
import { projects } from './sections/projects.js';
import { skills } from './sections/skills.js';
import { certifications } from './sections/certifications.js';
import { achievements } from './sections/achievements.js';
import { education } from './sections/education.js';
import { contact } from './sections/contact.js';
import { beyond } from './sections/beyond.js';
import { initTheme } from './ui/theme.js';
import { initNavigation } from './ui/navigation.js';
import { initReveal, initCopyButtons } from './ui/interactions.js';

/** Page order. */
const SECTIONS = [hero, about, experience, projects, skills, certifications, achievements, education, contact, beyond];

async function init() {
  const main = document.getElementById('main');
  initTheme();
  document.getElementById('current-year').textContent = new Date().getFullYear();

  try {
    const content = await loadContent();
    const context = { resume: await resolveResume(content.profile.resume) };
    main.append(...SECTIONS.map((render) => render(content, context)).filter(Boolean));
    initNavigation(content.navigation.items);
    initReveal();
    initCopyButtons();
    // Sections did not exist when the browser first tried to follow the hash.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  } catch (error) {
    console.error(error);
    main.replaceChildren(h('div', { class: 'container fallback', role: 'alert' },
      h('h1', {}, 'The portfolio could not load'),
      h('p', {}, 'Please refresh the page, or visit ',
        h('a', { href: 'https://github.com/ThanhDeveloper' }, 'my GitHub profile'), '.')));
  } finally {
    main.removeAttribute('aria-busy');
  }
}

init();
