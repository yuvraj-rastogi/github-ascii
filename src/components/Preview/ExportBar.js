import { el } from '../../utils/dom.js';

const FORMATS = [
  { id: 'markdown', label: 'Markdown' },
  { id: 'html', label: 'HTML' },
  { id: 'url', label: 'URL' }
];

/**
 * Export & Copy Actions Bar.
 */
export function ExportBar({ initialFormat = 'markdown', getSnippet, onDownload }) {
  let activeFormat = initialFormat;

  const codeBox = el('textarea', {
    id: 'export-snippet',
    className: 'export-code',
    readOnly: true,
    rows: 3,
    'aria-label': 'Generated embed snippet',
    onclick: (e) => e.target.select()
  });

  const copyBtn = el(
    'button',
    {
      type: 'button',
      id: 'btn-copy-snippet',
      className: 'btn btn-primary btn-sm',
      onclick: async () => {
        try {
          await navigator.clipboard.writeText(codeBox.value);
          copyBtn.textContent = 'Copied';
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 1500);
        } catch {
          codeBox.select();
        }
      }
    },
    'Copy'
  );

  const downloadBtn = el(
    'button',
    {
      type: 'button',
      id: 'btn-download-svg',
      className: 'btn btn-secondary btn-sm',
      onclick: async () => {
        downloadBtn.disabled = true;
        downloadBtn.textContent = 'Downloading...';
        try {
          await onDownload();
        } finally {
          downloadBtn.disabled = false;
          downloadBtn.textContent = 'Download SVG';
        }
      }
    },
    'Download SVG'
  );

  const tabButtons = FORMATS.map((fmt) =>
    el(
      'button',
      {
        type: 'button',
        className: `seg-btn${fmt.id === activeFormat ? ' is-active' : ''}`,
        onclick: () => {
          activeFormat = fmt.id;
          tabButtons.forEach((btn, idx) => {
            btn.classList.toggle('is-active', FORMATS[idx].id === activeFormat);
          });
          codeBox.value = getSnippet(activeFormat);
        }
      },
      fmt.label
    )
  );

  codeBox.value = getSnippet(activeFormat);

  const element = el(
    'div',
    { className: 'panel export-panel' },
    el(
      'div',
      { className: 'panel-header' },
      el('div', { className: 'seg-group', role: 'tablist', 'aria-label': 'Export format' }, tabButtons),
      el('div', { className: 'panel-actions' }, downloadBtn, copyBtn)
    ),
    el('div', { className: 'export-body' }, codeBox)
  );

  return {
    element,
    refresh() {
      codeBox.value = getSnippet(activeFormat);
    }
  };
}
