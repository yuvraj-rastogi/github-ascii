import { el } from '../../utils/dom.js';

/**
 * Live SVG Preview Container with AbortController-backed fetching
 * to prevent out-of-order renders and stale browser caching.
 */
export function SvgPreview({ initialUrl }) {
  const statusBadge = el('span', { className: 'preview-status' }, '940 × 540 · SVG');

  const img = el('img', {
    id: 'card-preview',
    className: 'preview-image',
    src: initialUrl,
    alt: 'Generated Terminal Profile Card SVG'
  });

  const openLink = el(
    'a',
    {
      href: initialUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
      className: 'btn btn-ghost btn-sm'
    },
    'Open SVG'
  );

  let currentAbort = null;
  let currentObjectUrl = null;
  let lastRenderedUrl = initialUrl;

  const container = el(
    'div',
    { className: 'panel preview-panel' },
    el(
      'div',
      { className: 'panel-header' },
      el('h2', { className: 'panel-title' }, 'Preview'),
      el(
        'div',
        { className: 'panel-actions' },
        statusBadge,
        openLink
      )
    ),
    el('div', { className: 'preview-stage' }, img)
  );

  return {
    element: container,

    setStatus(text) {
      statusBadge.textContent = text;
    },

    async update(url) {
      openLink.href = url;

      if (url === lastRenderedUrl) {
        statusBadge.textContent = '940 × 540 · SVG';
        img.classList.remove('is-loading');
        return;
      }

      if (currentAbort) {
        currentAbort.abort();
      }
      currentAbort = new AbortController();
      const { signal } = currentAbort;

      statusBadge.textContent = 'Rendering...';
      img.classList.add('is-loading');

      try {
        const res = await fetch(url, { signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const svgText = await res.text();
        if (signal.aborted) return;

        const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
        const nextObjectUrl = URL.createObjectURL(blob);

        img.onload = () => {
          if (currentObjectUrl && currentObjectUrl !== nextObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
          }
          currentObjectUrl = nextObjectUrl;
          lastRenderedUrl = url;
          statusBadge.textContent = '940 × 540 · SVG';
          img.classList.remove('is-loading');
        };

        img.onerror = () => {
          URL.revokeObjectURL(nextObjectUrl);
          statusBadge.textContent = 'Preview Error';
          img.classList.remove('is-loading');
        };

        img.src = nextObjectUrl;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        statusBadge.textContent = 'Preview Error';
        img.classList.remove('is-loading');
      }
    }
  };
}
