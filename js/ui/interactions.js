/** Scroll reveal. Elements already on screen are never hidden. */
export function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.remove('reveal'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      // Also reveal anything the visitor jumped past with an anchor link.
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -5% 0px' });

  for (const target of targets) {
    if (target.getBoundingClientRect().top < window.innerHeight) target.classList.remove('reveal');
    else observer.observe(target);
  }
}

/** Buttons with data-copy put their value on the clipboard. */
export function initCopyButtons() {
  for (const button of document.querySelectorAll('[data-copy]')) {
    const label = button.querySelector('span');
    const idle = label.textContent;
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        label.textContent = 'Copied';
      } catch {
        label.textContent = button.dataset.copy;
      }
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = idle; }, 2500);
    });
  }
}
