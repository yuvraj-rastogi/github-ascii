import { el } from '../../utils/dom.js';

/**
 * Accessible Text input field with live character counter.
 */
export function TextField({ id, label, hint, value, maxLength, placeholder, onInput }) {
  const counter = el('span', { className: 'field-meta' }, `${value.length}/${maxLength}`);

  const input = el('input', {
    id,
    type: 'text',
    className: 'field-control',
    value,
    maxLength,
    placeholder: placeholder || '',
    'aria-label': label,
    oninput: (e) => {
      const next = e.target.value;
      counter.textContent = `${next.length}/${maxLength}`;
      onInput(next);
    }
  });

  return {
    element: el(
      'div',
      { className: 'field' },
      el(
        'div',
        { className: 'field-header' },
        el('label', { htmlFor: id, className: 'field-label' }, label),
        hint ? el('span', { className: 'field-meta' }, `${hint} · ${value.length}/${maxLength}`) : counter
      ),
      input
    ),
    setValue(next) {
      input.value = next;
      counter.textContent = `${next.length}/${maxLength}`;
    }
  };
}
