import { el } from '../../utils/dom.js';
import { loadTemplates, saveTemplate, deleteTemplate } from '../../features/customization/storage.js';

/**
 * Saved Templates Panel (persisted in localStorage).
 */
export function TemplatesPanel({ getState, onApply }) {
  let templates = loadTemplates();

  const nameInput = el('input', {
    id: 'cfg-template-name',
    type: 'text',
    className: 'field-control',
    maxLength: 40,
    placeholder: 'Template name...',
    'aria-label': 'Template name'
  });

  const saveBtn = el(
    'button',
    {
      type: 'button',
      id: 'btn-save-template',
      className: 'btn btn-primary btn-sm',
      onclick: handleSave
    },
    'Save'
  );

  const listEl = el('div', { className: 'templates-list' });

  function handleSave() {
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }
    templates = saveTemplate(name, getState());
    nameInput.value = '';
    renderList();
  }

  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
  });

  function renderList() {
    listEl.innerHTML = '';
    if (templates.length === 0) {
      listEl.appendChild(el('p', { className: 'socials-empty' }, 'No saved templates.'));
      return;
    }

    for (const tpl of templates) {
      const applyBtn = el(
        'button',
        {
          type: 'button',
          className: 'template-apply',
          title: `Load "${tpl.name}"`,
          onclick: () => onApply(tpl.state)
        },
        tpl.name
      );

      const removeBtn = el(
        'button',
        {
          type: 'button',
          className: 'btn btn-ghost btn-icon',
          'aria-label': `Delete template ${tpl.name}`,
          title: 'Delete template',
          onclick: () => {
            templates = deleteTemplate(tpl.id);
            renderList();
          }
        },
        '×'
      );

      listEl.appendChild(el('div', { className: 'template-row' }, applyBtn, removeBtn));
    }
  }

  renderList();

  return el(
    'section',
    { className: 'panel control-group' },
    el('div', { className: 'panel-header' }, el('h2', { className: 'panel-title' }, 'Templates')),
    el(
      'div',
      { className: 'control-fields' },
      el('div', { className: 'template-save-row' }, nameInput, saveBtn),
      listEl
    )
  );
}
