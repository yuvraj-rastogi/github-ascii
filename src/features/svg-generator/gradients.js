/**
 * Generates reusable SVG definitions and embedded styling with animation.
 */

import { FONT_STACK } from './typography.js';

/**
 * Creates the SVG <defs> markup.
 *
 * @returns {string} - SVG <defs> tag contents
 */
export function renderDefs() {
  return `
    <defs>
      <!-- Embedded CSS for animations and crisp typography -->
      <style>
        .terminal-text {
          font-family: ${FONT_STACK};
          text-rendering: geometricPrecision;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .bold { font-weight: 700; }
        .medium { font-weight: 500; }
        .regular { font-weight: 400; }

        /* Terminal Cursor Blinking Animation */
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .cursor {
          animation: blink 1s step-end infinite;
        }
      </style>
    </defs>
  `.trim();
}

export default renderDefs;
