/**
 * Typography constants and font definitions for the SVG renderer.
 */

// Cross-platform, reliable system monospace font stack.
// Prioritizes JetBrains Mono, then modern monospace developer fonts,
// followed by platform defaults, ensuring identical character aspect ratios.
export const FONT_STACK = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Menlo, Monaco, 'Courier New', monospace";

export const FONT_SIZES = {
  title: 13,
  lastLogin: 14,
  header: 15,
  info: 14,
  percent: 28,
  donutLabel: 11,
  asciiDonut: 11.5,
  footer: 14
};

export default {
  FONT_STACK,
  FONT_SIZES
};

