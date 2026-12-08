import { el } from '../../utils/dom.js';

/**
 * Main 2-column responsive workspace shell.
 */
export function Shell({ header, primary, sidebar }) {
  return el(
    'div',
    { className: 'app-shell' },
    header,
    el(
      'main',
      { className: 'workspace' },
      el('section', { className: 'workspace-primary', 'aria-label': 'SVG Preview and Export' }, primary),
      el('aside', { className: 'workspace-sidebar', 'aria-label': 'Customization Controls' }, sidebar)
    )
  );
}
