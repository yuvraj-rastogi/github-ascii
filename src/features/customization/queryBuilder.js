/**
 * Query String & Export Snippet Builder
 */

import { DEFAULT_CUSTOMIZATION } from './presets.js';

/**
 * Checks whether the socials array differs from the default socials.
 */
function socialsEqual(a = [], b = []) {
  if (a.length !== b.length) return false;
  return a.every((item, i) => item.platform === b[i].platform && item.handle === b[i].handle);
}

/**
 * Builds a clean URLSearchParams query string from the current customization state.
 *
 * @param {Object} state
 * @returns {string} Query string starting with '?' or ''
 */
export function buildCardQuery(state) {
  const params = new URLSearchParams();

  if (state.username && state.username.trim() !== DEFAULT_CUSTOMIZATION.username) {
    params.set('user', state.username.trim().replace(/^@+/, ''));
  }

  if (state.name && state.name.trim() !== DEFAULT_CUSTOMIZATION.name) {
    params.set('name', state.name.trim());
  }

  if (state.donut === 'mobius') {
    params.set('mobius', 'ascii');
  } else if (state.donut) {
    params.set('donut', state.donut);
  }

  if (state.speed) {
    params.set('speed', state.speed);
  }

  if (state.theme && state.theme !== DEFAULT_CUSTOMIZATION.theme) {
    params.set('theme', state.theme);
  }

  if (state.osName && state.osName.trim() !== DEFAULT_CUSTOMIZATION.osName) {
    params.set('os_name', state.osName.trim());
  }

  if (state.osLabel && state.osLabel.trim() !== DEFAULT_CUSTOMIZATION.osLabel) {
    params.set('os_label', state.osLabel.trim());
  }

  const role = (state.role ?? '').trim();
  if (role !== DEFAULT_CUSTOMIZATION.role) {
    params.set('role', role);
  }

  const skills = (state.skills ?? '').trim();
  if (skills !== DEFAULT_CUSTOMIZATION.skills) {
    params.set('skills', skills);
  }

  const languages = (state.languages ?? '').trim();
  if (languages !== DEFAULT_CUSTOMIZATION.languages) {
    params.set('languages', languages);
  }

  const frameworks = (state.frameworks ?? '').trim();
  if (frameworks !== DEFAULT_CUSTOMIZATION.frameworks) {
    params.set('frameworks', frameworks);
  }

  if (Array.isArray(state.socials) && !socialsEqual(state.socials, DEFAULT_CUSTOMIZATION.socials)) {
    const validSocials = state.socials.filter(s => (s.platform || '').trim() && (s.handle || '').trim());
    if (validSocials.length === 0) {
      params.set('socials', 'none');
    } else {
      for (const s of validSocials) {
        params.append('social', `${s.platform.trim()}:${s.handle.trim()}`);
      }
    }
  }

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Builds the API URL for a given origin.
 *
 * @param {Object} state
 * @param {string} [origin='']
 * @returns {string}
 */
export function buildCardUrl(state, origin = '') {
  const base = origin ? origin.replace(/\/$/, '') : '';
  return `${base}/api/card${buildCardQuery(state)}`;
}

/**
 * Formats the card URL into an embeddable snippet.
 *
 * @param {Object} state
 * @param {'markdown'|'html'|'url'} format
 * @param {string} origin
 * @returns {string}
 */
export function buildExportSnippet(state, format, origin) {
  const url = buildCardUrl(state, origin);

  if (format === 'markdown') {
    return `![Github ASCII](${url})`;
  }
  if (format === 'html') {
    return `<p align="center">\n  <img src="${url}" alt="Github ASCII" />\n</p>`;
  }
  return url;
}
