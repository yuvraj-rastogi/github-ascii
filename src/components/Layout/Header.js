import { el } from '../../utils/dom.js';

/**
 * Minimal Top Navigation Bar.
 */
export function Header({ onReset }) {
  const brandSlot = el('div', { className: 'brand', 'aria-label': 'Github ASCII' });

  // Load public/assets/logo.svg and render it directly as inline <svg>
  fetch('/assets/logo.svg')
    .then((res) => (res.ok ? res.text() : ''))
    .then((svgText) => {
      if (!svgText) return;
      const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      if (svgEl) {
        svgEl.classList.add('brand-logo');

        svgEl.setAttribute('width', '632');
        svgEl.setAttribute('height', '732');

        svgEl.style.width = '150px';
        svgEl.style.height = '150px';
        svgEl.style.maxWidth = 'none';
        svgEl.style.maxHeight = 'none';

        brandSlot.replaceChildren(svgEl);
      }
    })
    .catch(() => {
      brandSlot.replaceChildren(
        el('img', {
          src: '/assets/logo.svg',
          alt: 'Github ASCII',
          className: 'brand-logo'
        })
      );
    });

  return el(
    'header',
    { className: 'app-header' },
    el(
      'div',
      { className: 'app-header-inner' },
      brandSlot,
      el(
        'nav',
        { className: 'header-nav', 'aria-label': 'Primary' },
        el(
          'a',
          {
            href: '/api/card',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'nav-link'
          },
          'Endpoint'
        ),
        el(
          'button',
          {
            type: 'button',
            className: 'btn btn-ghost btn-sm',
            onclick: onReset
          },
          'Reset'
        )
      )
    )
  );
}
