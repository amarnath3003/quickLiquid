import { inject } from '@vercel/analytics';

inject();

const filters = document.querySelector<HTMLElement>('[data-blog-filters]');
if (filters) {
  const buttons = filters.querySelectorAll<HTMLButtonElement>('[data-topic-choice]');
  const groups = document.querySelectorAll<HTMLElement>('[data-topic]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const topic = button.dataset.topicChoice;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const group of groups) group.hidden = topic !== 'all' && group.dataset.topic !== topic;
    });
  }
  filters.hidden = false;
}

const demo = document.querySelector<HTMLElement>('[data-navbar-demo]');
if (demo) {
  void import('./navbar-demo').then(({ renderNavbar }) => renderNavbar(demo)).catch(console.error);
}

if (navigator.clipboard?.writeText) {
  for (const block of document.querySelectorAll('pre')) {
    const code = block.querySelector('code');
    if (!code) continue;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'blog-copy';
    button.textContent = 'Copy code';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? '');
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Select code to copy';
      }
    });

    const container = document.createElement('div');
    container.className = 'blog-code';
    block.replaceWith(container);
    container.append(button, block);
  }
}
