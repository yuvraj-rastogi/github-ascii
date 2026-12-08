import { el } from '../../utils/dom.js';
import { THEME_OPTIONS, SHAPE_OPTIONS, SPEED_OPTIONS } from '../../features/customization/presets.js';
import { SelectField } from '../Inputs/SelectField.js';
import { TextField } from '../Inputs/TextField.js';

/**
 * Customization Controls Sidebar.
 */
export function ControlsPanel({ state, onChange }) {
  let currentSocials = state.socials.map(s => ({ ...s }));

  const nameField = TextField({
    id: 'cfg-name',
    label: 'Name',
    value: state.name,
    maxLength: 40,
    placeholder: 'Octocat',
    onInput: (val) => onChange('name', val)
  });

  const usernameField = TextField({
    id: 'cfg-username',
    label: 'GitHub Username',
    value: state.username,
    maxLength: 39,
    placeholder: 'octocat',
    onInput: (val) => onChange('username', val)
  });

  // Dynamic Socials Editor (Platform + Handle, no URL)
  const socialsListEl = el('div', { className: 'socials-list' });
  const addSocialBtn = el(
    'button',
    {
      type: 'button',
      className: 'btn btn-ghost btn-sm',
      onclick: () => {
        if (currentSocials.length >= 6) return;
        currentSocials.push({ platform: '', handle: '' });
        renderSocialRows();
        emitSocials();
      }
    },
    '+ Add'
  );

  function emitSocials() {
    onChange('socials', currentSocials.map(s => ({ ...s })));
  }

  function renderSocialRows() {
    socialsListEl.innerHTML = '';
    addSocialBtn.disabled = currentSocials.length >= 6;

    if (currentSocials.length === 0) {
      socialsListEl.appendChild(
        el('p', { className: 'socials-empty' }, 'No social rows added.')
      );
      return;
    }

    currentSocials.forEach((social, index) => {
      const platformInput = el('input', {
        type: 'text',
        className: 'field-control social-platform',
        value: social.platform,
        maxLength: 24,
        placeholder: 'Platform',
        'aria-label': `Social ${index + 1} platform`,
        oninput: (e) => {
          currentSocials[index].platform = e.target.value;
          emitSocials();
        }
      });

      const handleInput = el('input', {
        type: 'text',
        className: 'field-control social-handle',
        value: social.handle,
        maxLength: 60,
        placeholder: 'Handle',
        'aria-label': `Social ${index + 1} handle`,
        oninput: (e) => {
          currentSocials[index].handle = e.target.value;
          emitSocials();
        }
      });

      const removeBtn = el(
        'button',
        {
          type: 'button',
          className: 'btn btn-ghost btn-icon',
          'aria-label': `Remove social ${index + 1}`,
          title: 'Remove',
          onclick: () => {
            currentSocials.splice(index, 1);
            renderSocialRows();
            emitSocials();
          }
        },
        '×'
      );

      socialsListEl.appendChild(
        el('div', { className: 'social-row' }, platformInput, handleInput, removeBtn)
      );
    });
  }

  renderSocialRows();

  const themeField = SelectField({
    id: 'cfg-theme',
    label: 'Theme',
    value: state.theme,
    options: THEME_OPTIONS,
    onChange: (val) => onChange('theme', val)
  });

  const shapeField = SelectField({
    id: 'cfg-donut',
    label: 'Shape Mode',
    value: state.donut,
    options: SHAPE_OPTIONS,
    onChange: (val) => onChange('donut', val)
  });

  const speedField = SelectField({
    id: 'cfg-speed',
    label: 'Animation Speed',
    value: state.speed,
    options: SPEED_OPTIONS,
    onChange: (val) => onChange('speed', val)
  });

  const osNameField = TextField({
    id: 'cfg-os-name',
    label: 'OS Name (Prompt)',
    value: state.osName,
    maxLength: 30,
    placeholder: 'archlinux',
    onInput: (val) => onChange('osName', val)
  });

  const osLabelField = TextField({
    id: 'cfg-os-label',
    label: 'OS Label',
    value: state.osLabel,
    maxLength: 40,
    placeholder: 'Arch Linux x86_64',
    onInput: (val) => onChange('osLabel', val)
  });

  const roleField = TextField({
    id: 'cfg-role',
    label: 'Role',
    value: state.role,
    maxLength: 60,
    placeholder: 'Full-Stack Engineer',
    onInput: (val) => onChange('role', val)
  });

  const skillsField = TextField({
    id: 'cfg-skills',
    label: 'Skills',
    value: state.skills,
    maxLength: 140,
    placeholder: 'Docker, Linux, Systems, Rust',
    onInput: (val) => onChange('skills', val)
  });

  const languagesField = TextField({
    id: 'cfg-languages',
    label: 'Languages',
    value: state.languages,
    maxLength: 140,
    placeholder: 'TypeScript, Go, Python',
    onInput: (val) => onChange('languages', val)
  });

  const frameworksField = TextField({
    id: 'cfg-frameworks',
    label: 'Frameworks',
    value: state.frameworks,
    maxLength: 140,
    placeholder: 'Next.js, React, Node.js',
    onInput: (val) => onChange('frameworks', val)
  });

  const element = el(
    'div',
    { className: 'controls-stack' },
    el(
      'section',
      { className: 'panel control-group' },
      el('div', { className: 'panel-header' }, el('h2', { className: 'panel-title' }, 'Profile')),
      el(
        'div',
        { className: 'control-fields' },
        nameField.element,
        usernameField.element,
        el(
          'div',
          { className: 'field' },
          el(
            'div',
            { className: 'field-header' },
            el('span', { className: 'field-label' }, 'Socials'),
            addSocialBtn
          ),
          socialsListEl
        )
      )
    ),
    el(
      'section',
      { className: 'panel control-group' },
      el('div', { className: 'panel-header' }, el('h2', { className: 'panel-title' }, 'Appearance')),
      el('div', { className: 'control-fields' }, themeField, shapeField, speedField)
    ),
    el(
      'section',
      { className: 'panel control-group' },
      el('div', { className: 'panel-header' }, el('h2', { className: 'panel-title' }, 'System & Metadata')),
      el(
        'div',
        { className: 'control-fields' },
        osNameField.element,
        osLabelField.element,
        roleField.element,
        skillsField.element,
        languagesField.element,
        frameworksField.element
      )
    )
  );

  return {
    element,
    sync(nextState) {
      nameField.setValue(nextState.name);
      usernameField.setValue(nextState.username);
      currentSocials = nextState.socials.map(s => ({ ...s }));
      renderSocialRows();
      document.getElementById('cfg-theme').value = nextState.theme;
      document.getElementById('cfg-donut').value = nextState.donut;
      document.getElementById('cfg-speed').value = nextState.speed;
      osNameField.setValue(nextState.osName);
      osLabelField.setValue(nextState.osLabel);
      roleField.setValue(nextState.role);
      skillsField.setValue(nextState.skills);
      languagesField.setValue(nextState.languages);
      frameworksField.setValue(nextState.frameworks);
    }
  };
}
