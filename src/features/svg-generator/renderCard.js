/**
 * Lossless Pure SVG Terminal Card Renderer.
 * Generates valid, self-contained SVG without rasterization, foreignObject, or external fonts.
 */

import { escapeXml } from '../../utils/escapeXml.js';
import { getThemeColors } from '../../utils/colors.js';
import { DEFAULTS } from '../../config/defaults.js';
import { renderDefs } from './gradients.js';
import { renderDonut } from './donut.js';

/**
 * Splits a long comma-separated list into lines of at most maxChars characters.
 * Preserves tags cleanly without cutting words in half.
 *
 * @param {string} text
 * @param {number} maxChars
 * @returns {string[]}
 */
export function wrapCommaSeparatedList(text, maxChars = 42) {
  if (!text) return [];
  const trimmed = String(text).trim();
  if (trimmed.length <= maxChars) return [trimmed];

  if (trimmed.includes(',')) {
    const items = trimmed.split(',').map(s => s.trim()).filter(Boolean);
    if (items.length <= 1) return [trimmed];

    const lines = [];
    let currentLine = '';

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const candidate = currentLine ? `${currentLine}, ${item}` : item;
      if (candidate.length <= maxChars) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine + ',');
          currentLine = item;
        } else {
          lines.push(item + (i < items.length - 1 ? ',' : ''));
          currentLine = '';
        }
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
    return lines.length > 0 ? lines : [trimmed];
  }

  // Fallback: wrap by words if no commas are present
  const words = trimmed.split(/\s+/).filter(Boolean);
  const lines = [];
  let currentLine = '';
  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length <= maxChars) {
      currentLine = candidate;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines.length > 0 ? lines : [trimmed];
}

/**
 * Calculates approximate character width in monospace font at 14px.
 *
 * @param {string} text
 * @param {number} [fontSize=14]
 * @returns {number}
 */
function measureMonospaceWidth(text, fontSize = 14) {
  if (!text) return 0;
  return text.length * (fontSize * 0.605);
}

/**
 * Renders the complete Terminal Card SVG string.
 *
 * @param {Object} config - Validated card configuration
 * @returns {string} - Complete standalone SVG document string
 */
export function renderCard(config = {}) {
  const colors = getThemeColors(config.theme, config);

  const width = config.width || DEFAULTS.width;
  const height = config.height || DEFAULTS.height;

  // Header content
  const title = config.title || DEFAULTS.title;
  const showLights = config.showLights !== false;
  const showTitle = config.showTitle !== false;

  // Body content
  const lastLogin = config.lastLogin || '';
  const showLastLogin = Boolean(config.showLastLogin && lastLogin);

  // Panel B content
  const user = config.user || DEFAULTS.user;
  const host = config.host || DEFAULTS.host;
  const name = config.name || DEFAULTS.name;
  const osName = config.osName || DEFAULTS.osName;
  const osLabel = config.osLabel || config.os || DEFAULTS.osLabel;
  const separator = config.separator || DEFAULTS.separator;

  // Helper to split long comma-separated lists across multiple lines cleanly
  const createWrappedRows = (key, rawVal, isTag, maxChars = 42) => {
    if (!rawVal) return [];
    const lines = wrapCommaSeparatedList(rawVal, maxChars);
    if (lines.length === 0) return [];
    return lines.map((line, idx) => ({
      key: idx === 0 ? key : '',
      val: line,
      isTag,
      isContinuation: idx > 0
    }));
  };

  // Dynamic social rows from configuration
  const rawSocials = Array.isArray(config.socials) ? config.socials : DEFAULTS.socials;
  const socialRows = rawSocials
    .filter(s => s && typeof s === 'object' && s.platform && s.handle)
    .slice(0, 6)
    .map(s => ({
      key: String(s.platform),
      val: String(s.handle),
      isTag: false
    }));

  // Optional metadata fields: hide row completely when explicitly empty ('')
  const shell = config.shell !== undefined ? config.shell : DEFAULTS.shell;
  const role = config.role !== undefined ? config.role : DEFAULTS.role;
  const skills = config.skills !== undefined ? config.skills : DEFAULTS.skills;
  const languages = config.languages !== undefined ? config.languages : DEFAULTS.languages;
  const frameworks = config.frameworks !== undefined ? config.frameworks : DEFAULTS.frameworks;

  // Info fields with dynamic wrapping; empty optional categories are omitted
  const infoRows = [
    { key: 'OS', val: osLabel, isTag: false },
    ...(shell ? [{ key: 'Shell', val: shell, isTag: false }] : []),
    { key: 'Name', val: name, isTag: false },
    ...(role ? [{ key: 'Role', val: role, isTag: false }] : []),
    ...(skills ? createWrappedRows('Skills', skills, true) : []),
    ...(languages ? createWrappedRows('Languages', languages, true) : []),
    ...(frameworks ? createWrappedRows('Frameworks', frameworks, false) : []),
    ...socialRows
  ];

  // Footer content
  const welcome = config.welcome || `Welcome, ${name}`;
  const prompt = config.prompt || `[${user}@${osName} ~]$`;
  const showCursor = config.showCursor !== false;
  const showFooter = config.showFooter !== false;
  const showPalette = config.showPalette !== false;

  // Compute cursor position dynamically based on prompt length
  const promptWidth = measureMonospaceWidth(prompt, 14);
  const cursorX = Math.round(28 + promptWidth + 8);

  // XML-escaped dynamic values
  const escapedTitle = escapeXml(title);
  const escapedLastLogin = escapeXml(lastLogin);
  const escapedUser = escapeXml(user);
  const escapedHost = escapeXml(host);
  const escapedSeparator = escapeXml(separator);
  const escapedWelcome = escapeXml(welcome);
  const escapedPrompt = escapeXml(prompt);

  // Dynamically calculate row height to fit extra wrapped rows with zero overlap
  const totalRows = infoRows.length;
  const rowHeight = totalRows <= 9
    ? 22
    : Math.max(16, Math.min(21, Math.floor(235 / totalRows)));
  const startY = totalRows > 9 ? 158 : 162;
  const paletteY = Math.min(425, startY + totalRows * rowHeight + 10);

  const renderedRows = infoRows.map((row, index) => {
    const y = startY + index * rowHeight;
    const escapedVal = escapeXml(row.val);
    const valColor = row.isTag ? colors.tagColor : colors.textColor;
    const tagWeight = row.isTag ? 'bold' : 'regular';

    const keyMarkup = row.key
      ? `<text class="terminal-text bold" x="400" y="${y}" font-size="14" font-weight="700" fill="${colors.accent}">${escapeXml(row.key)}<tspan fill="${colors.dimColor}">:</tspan></text>`
      : '';

    return `
      <g class="info-row" transform="translate(0, 0)">
        ${keyMarkup}
        <text class="terminal-text ${tagWeight}" x="530" y="${y}" font-size="14" fill="${valColor}">
          ${escapedVal}
        </text>
      </g>
    `.trim();
  }).join('\n      ');

  // Render Color Palette Swatches
  const paletteBoxes = showPalette && Array.isArray(colors.palette)
    ? colors.palette.map((hex, i) => {
        const x = 400 + i * 24;
        return `<rect class="color-box" x="${x}" y="${paletteY}" width="18" height="14" fill="${hex}" />`;
      }).join('\n        ')
    : '';

  // Render Panel A (ASCII Shape)
  const donutMarkup = renderDonut({
    ...config,
    colors
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 ${width} ${height}"
  width="${width}"
  height="${height}"
  fill="none"
  preserveAspectRatio="xMidYMid meet"
  role="img"
  aria-label="Terminal Profile Card: ${escapedUser}@${escapedHost}"
>
  <title>${escapedTitle}</title>
  <desc>Terminal Profile Card for ${escapedUser}</desc>

  ${renderDefs()}

  <!-- Terminal Window Outer Frame -->
  <rect
    class="terminal-window-bg"
    x="0.5"
    y="0.5"
    width="${width - 1}"
    height="${height - 1}"
    fill="${colors.bg}"
    stroke="${colors.borderColor}"
    stroke-width="1"
  />

  <!-- Top Title Bar -->
  <rect
    class="terminal-header-bg"
    x="1"
    y="1"
    width="${width - 2}"
    height="39"
    fill="${colors.headerBg}"
  />
  <line
    class="terminal-header-border"
    x1="0"
    y1="40"
    x2="${width}"
    y2="40"
    stroke="${colors.borderColor}"
    stroke-width="1"
  />

  ${showLights ? `
  <!-- Traffic Light Window Controls -->
  <g id="traffic-lights">
    <circle class="dot red" cx="22" cy="20" r="6" fill="#ff5f56" />
    <circle class="dot yellow" cx="42" cy="20" r="6" fill="#ffbd2e" />
    <circle class="dot green" cx="62" cy="20" r="6" fill="#27c93f" />
  </g>
  ` : ''}

  ${showTitle ? `
  <!-- Title Bar Text -->
  <text
    class="terminal-text medium"
    x="${width / 2}"
    y="25"
    text-anchor="middle"
    font-size="13"
    fill="${colors.dimColor}"
    letter-spacing="0.3"
  >${escapedTitle}</text>
  ` : ''}

  <!-- Terminal Body: Last Login Line -->
  ${showLastLogin ? `
  <text
    class="terminal-text"
    x="28"
    y="78"
    font-size="14"
    fill="${colors.dimColor}"
  >${escapedLastLogin}</text>
  ` : ''}

  <!-- ==================== 2-PANEL LAYOUT ==================== -->
  <!-- Panel A: 3D ASCII Component -->
  ${donutMarkup}

  <!-- Panel B: CLI Neofetch Info -->
  <g id="panel-b">
    <!-- CLI User Header -->
    <text class="terminal-text bold" x="400" y="120" font-size="15" font-weight="700">
      <tspan fill="${colors.accent}">${escapedUser}</tspan><tspan fill="${colors.textColor}">@</tspan><tspan fill="${colors.accent}">${escapedHost}</tspan>
    </text>

    <!-- CLI Separator -->
    <text class="terminal-text" x="400" y="139" font-size="14" fill="#52525b">
      ${escapedSeparator}
    </text>

    <!-- Info Rows -->
    ${renderedRows}

    <!-- CLI Color Palette Swatches -->
    ${showPalette ? `
    <g id="color-palette">
      ${paletteBoxes}
    </g>
    ` : ''}
  </g>

  <!-- ==================== TERMINAL FOOTER ==================== -->
  ${showFooter ? `
  <g id="terminal-footer">
    <!-- Welcome Text -->
    <text
      class="terminal-text"
      x="28"
      y="456"
      font-size="14"
      fill="${colors.textColor}"
    >${escapedWelcome}</text>

    <!-- Command Prompt Line -->
    <text
      class="terminal-text medium"
      x="28"
      y="486"
      font-size="14"
      font-weight="500"
      fill="${colors.promptColor}"
    >${escapedPrompt}</text>

    ${showCursor ? `
    <!-- Cursor Block -->
    <rect
      class="cursor"
      x="${cursorX}"
      y="473"
      width="9"
      height="17"
      fill="${colors.cursorColor}"
    >
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
    </rect>
    ` : ''}
  </g>
  ` : ''}
</svg>
`.trim();
}

export default renderCard;
