/**
 * Color utility and theme definitions for the Terminal Card SVG API.
 */

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/**
 * Checks whether a color string is a valid hex color code.
 *
 * @param {string} color
 * @returns {boolean}
 */
export function isValidHex(color) {
  if (typeof color !== 'string') return false;
  return HEX_COLOR_REGEX.test(color.trim());
}

/**
 * Sanitizes a color input, ensuring it matches the strict hex regex.
 * If invalid or unsafe, returns the fallback color.
 *
 * @param {string} color
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeColor(color, fallback) {
  if (!color) return fallback;
  const trimmed = String(color).trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  return isValidHex(withHash) ? withHash : fallback;
}

/**
 * Built-in Terminal Themes
 */
export const THEMES = {
  dark: {
    name: 'dark',
    bg: '#0c0c0e',
    headerBg: '#18181b',
    borderColor: '#27272a',
    accent: '#38bdf8',
    textColor: '#e4e4e7',
    dimColor: '#71717a',
    tagColor: '#a7f3d0',
    promptColor: '#22c55e',
    donutTrack: '#27272a',
    donutStart: '#38bdf8',
    donutEnd: '#22c55e',
    cursorColor: '#a1a1aa',
    palette: ['#ef4444', '#22c55e', '#eab308', '#38bdf8', '#a855f7', '#14b8a6', '#e4e4e7']
  },
  arch: {
    name: 'arch',
    bg: '#0d1117',
    headerBg: '#161b22',
    borderColor: '#30363d',
    accent: '#1793d1',
    textColor: '#c9d1d9',
    dimColor: '#8b949e',
    tagColor: '#7ee787',
    promptColor: '#1793d1',
    donutTrack: '#21262d',
    donutStart: '#1793d1',
    donutEnd: '#58a6ff',
    cursorColor: '#c9d1d9',
    palette: ['#ff7b72', '#7ee787', '#d29922', '#58a6ff', '#bc8cff', '#39c5bb', '#f0f6fc']
  },
  dracula: {
    name: 'dracula',
    bg: '#282a36',
    headerBg: '#21222c',
    borderColor: '#44475a',
    accent: '#bd93f9',
    textColor: '#f8f8f2',
    dimColor: '#6272a4',
    tagColor: '#50fa7b',
    promptColor: '#ff79c6',
    donutTrack: '#44475a',
    donutStart: '#bd93f9',
    donutEnd: '#ff79c6',
    cursorColor: '#f8f8f2',
    palette: ['#ff5555', '#50fa7b', '#f1fa8c', '#bd93f9', '#ff79c6', '#8be9fd', '#f8f8f2']
  },
  nord: {
    name: 'nord',
    bg: '#2e3440',
    headerBg: '#242933',
    borderColor: '#434c5e',
    accent: '#88c0d0',
    textColor: '#d8dee9',
    dimColor: '#616e88',
    tagColor: '#a3be8c',
    promptColor: '#81a1c1',
    donutTrack: '#3b4252',
    donutStart: '#88c0d0',
    donutEnd: '#a3be8c',
    cursorColor: '#d8dee9',
    palette: ['#bf616a', '#a3be8c', '#ebcb8b', '#88c0d0', '#b48ead', '#8fbcbb', '#eceff4']
  },
  cyberpunk: {
    name: 'cyberpunk',
    bg: '#0b0e14',
    headerBg: '#121620',
    borderColor: '#fcee0a',
    accent: '#00ff9f',
    textColor: '#f0f0f0',
    dimColor: '#7b849b',
    tagColor: '#ff0055',
    promptColor: '#fcee0a',
    donutTrack: '#1e2433',
    donutStart: '#00ff9f',
    donutEnd: '#fcee0a',
    cursorColor: '#00ff9f',
    palette: ['#ff0055', '#00ff9f', '#fcee0a', '#00b8ff', '#b537f2', '#05ffa1', '#ffffff']
  },
  monokai: {
    name: 'monokai',
    bg: '#272822',
    headerBg: '#1e1f1c',
    borderColor: '#3e3d32',
    accent: '#66d9ef',
    textColor: '#f8f8f2',
    dimColor: '#75715e',
    tagColor: '#a6e22e',
    promptColor: '#a6e22e',
    donutTrack: '#3e3d32',
    donutStart: '#66d9ef',
    donutEnd: '#fd971f',
    cursorColor: '#f8f8f2',
    palette: ['#f92672', '#a6e22e', '#e6db74', '#66d9ef', '#ae81ff', '#a1efe4', '#f8f8f2']
  },
  light: {
    name: 'light',
    bg: '#ffffff',
    headerBg: '#f4f4f5',
    borderColor: '#e4e4e7',
    accent: '#0284c7',
    textColor: '#18181b',
    dimColor: '#71717a',
    tagColor: '#059669',
    promptColor: '#16a34a',
    donutTrack: '#e4e4e7',
    donutStart: '#0284c7',
    donutEnd: '#16a34a',
    cursorColor: '#71717a',
    palette: ['#dc2626', '#16a34a', '#ca8a04', '#0284c7', '#9333ea', '#0d9488', '#27272a']
  }
};

/**
 * Resolves theme and optional color overrides safely.
 *
 * @param {string} themeName
 * @param {Object} [overrides={}]
 * @returns {Object} Theme colors
 */
export function getThemeColors(themeName, overrides = {}) {
  const baseTheme = THEMES[themeName?.toLowerCase()] || THEMES.dark;

  return {
    ...baseTheme,
    bg: sanitizeColor(overrides.bg || overrides.background, baseTheme.bg),
    headerBg: sanitizeColor(overrides.headerBg, baseTheme.headerBg),
    borderColor: sanitizeColor(overrides.borderColor, baseTheme.borderColor),
    accent: sanitizeColor(overrides.accent || overrides.primaryColor, baseTheme.accent),
    textColor: sanitizeColor(overrides.textColor, baseTheme.textColor),
    dimColor: sanitizeColor(overrides.dimColor, baseTheme.dimColor),
    tagColor: sanitizeColor(overrides.tagColor, baseTheme.tagColor),
    promptColor: sanitizeColor(overrides.promptColor, baseTheme.promptColor),
    donutTrack: sanitizeColor(overrides.donutTrackColor, baseTheme.donutTrack),
    donutStart: sanitizeColor(overrides.donutColor, baseTheme.donutStart),
    donutEnd: sanitizeColor(overrides.donutColorEnd || overrides.secondaryColor, baseTheme.donutEnd),
    cursorColor: sanitizeColor(overrides.cursorColor, baseTheme.cursorColor),
    palette: Array.isArray(overrides.palette) && overrides.palette.length > 0
      ? overrides.palette.map((c, i) => sanitizeColor(c, baseTheme.palette[i] || '#e4e4e7'))
      : baseTheme.palette
  };
}

