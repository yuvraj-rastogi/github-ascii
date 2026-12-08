import { el } from '../../utils/dom.js';

/**
 * Accessible Select input field with label and query key metadata.
 */
export function SelectField({ id, label, hint, value, options, onChange }) {
  const select = el(
    'select',
    {
      id,
      className: 'field-control',
      'aria-label': label,
      onchange: (e) => onChange(e.target.value)
    },
    options.map((opt) =>
      el('option', { value: opt.value, selected: opt.value === value }, opt.label)
    )
  );

  return el(
    'div',
    { className: 'field' },
    el(
      'div',
      { className: 'field-header' },
      el('label', { htmlFor: id, className: 'field-label' }, label),
      hint ? el('span', { className: 'field-meta' }, hint) : null
    ),
    select
  );
}
