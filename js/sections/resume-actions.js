import { h, icon } from '../lib/dom.js';

/** CV buttons shared by the hero and contact sections. The first download is the primary action. */
export function resumeActions(resume) {
  if (!resume) return [];
  const { word, pdf, preview } = resume;
  const download = (entry, label, primary) => h('a', {
    class: primary ? 'button button--primary' : 'button', href: entry.file, download: entry.downloadName,
  }, icon('i-download'), label);

  return [
    word && download(word, word.label, true),
    pdf && download(pdf, word ? pdf.label : 'Download CV (PDF)', !word),
    preview && h('a', { class: 'button button--ghost', href: pdf.file, target: '_blank', rel: 'noopener' },
      icon('i-file-text'), preview,
      h('span', { class: 'visually-hidden' }, ' (PDF, opens in a new tab)')),
  ].filter(Boolean);
}
