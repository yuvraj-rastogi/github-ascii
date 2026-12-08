import { DEFAULT_CUSTOMIZATION } from './presets.js';

const STATE_KEY = 'github-ascii:current-state';
const TEMPLATES_KEY = 'github-ascii:templates';

function getStorage() {
  try {
    return typeof globalThis !== 'undefined' && globalThis.localStorage
      ? globalThis.localStorage
      : null;
  } catch {
    return null;
  }
}

export function cloneState(state) {
  return {
    ...DEFAULT_CUSTOMIZATION,
    ...state,
    socials: Array.isArray(state?.socials)
      ? state.socials.map(s => ({
          platform: String(s?.platform ?? ''),
          handle: String(s?.handle ?? '')
        }))
      : DEFAULT_CUSTOMIZATION.socials.map(s => ({ ...s }))
  };
}

export function loadState() {
  const storage = getStorage();
  if (!storage) return cloneState(DEFAULT_CUSTOMIZATION);
  try {
    const raw = storage.getItem(STATE_KEY);
    if (!raw) return cloneState(DEFAULT_CUSTOMIZATION);
    return cloneState(JSON.parse(raw));
  } catch {
    return cloneState(DEFAULT_CUSTOMIZATION);
  }
}

export function saveState(state) {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(STATE_KEY, JSON.stringify(cloneState(state)));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTemplates() {
  const storage = getStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(TEMPLATES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(t => t && typeof t === 'object' && typeof t.name === 'string' && t.state)
      .map(t => ({
        id: String(t.id || t.name),
        name: t.name,
        state: cloneState(t.state),
        updatedAt: Number(t.updatedAt) || Date.now()
      }));
  } catch {
    return [];
  }
}

function writeTemplates(templates) {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveTemplate(name, state) {
  const cleanName = String(name || '').trim().slice(0, 40);
  if (!cleanName) return loadTemplates();

  const templates = loadTemplates();
  const snapshot = cloneState(state);
  const existingIdx = templates.findIndex(
    t => t.name.toLowerCase() === cleanName.toLowerCase()
  );

  if (existingIdx !== -1) {
    templates[existingIdx] = {
      ...templates[existingIdx],
      name: cleanName,
      state: snapshot,
      updatedAt: Date.now()
    };
  } else {
    templates.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      state: snapshot,
      updatedAt: Date.now()
    });
  }

  writeTemplates(templates);
  return templates;
}

export function deleteTemplate(id) {
  const templates = loadTemplates().filter(t => t.id !== id);
  writeTemplates(templates);
  return templates;
}
