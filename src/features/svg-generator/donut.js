/**
 * Donut component generator for the Terminal Card SVG API.
 * Supports:
 * 1. Native SVG circular progress ring (vector with circumference & strokeDashoffset + motion)
 * 2. Animated 3D ASCII torus renderer with closed mathematical periodic loop (zero jump)
 * 3. 3D ASCII Möbius strip integration (half-twist topology)
 */

import { escapeXml } from '../../utils/escapeXml.js';
import { FONT_STACK } from './typography.js';
import { renderMobiusSvg } from './mobius.js';

const TAU = Math.PI * 2;

/**
 * Generates ASCII Donut frame lines based on 3D rotation angles A and B.
 * Exact algorithm from original index.js.
 *
 * @param {number} A - Rotation angle A
 * @param {number} B - Rotation angle B
 * @returns {string[]} Array of 22 lines, each 44 characters wide
 */
export function generateAsciiDonutLines(A = 1.0, B = 1.0) {
  const width = 44;
  const height = 22;
  const luminanceChars = '.,-~:;=!*#$@';

  const output = new Array(width * height).fill(' ');
  const zBuffer = new Array(width * height).fill(0);

  const cosA = Math.cos(A), sinA = Math.sin(A);
  const cosB = Math.cos(B), sinB = Math.sin(B);

  for (let theta = 0; theta < 6.28; theta += 0.07) {
    const cosTheta = Math.cos(theta), sinTheta = Math.sin(theta);

    for (let phi = 0; phi < 6.28; phi += 0.02) {
      const cosPhi = Math.cos(phi), sinPhi = Math.sin(phi);

      const circleX = 2 + cosTheta;
      const circleY = sinTheta;

      const x = circleX * (cosB * cosPhi + sinA * sinB * sinPhi) - circleY * cosA * sinB;
      const y = circleX * (sinB * cosPhi - sinA * cosB * sinPhi) + circleY * cosA * cosB;
      const z = 5 + cosA * circleX * sinPhi + circleY * sinA;
      const ooz = 1 / z;

      const xp = Math.floor(width / 2 + 28 * ooz * x);
      const yp = Math.floor(height / 2 - 14 * ooz * y);

      const L =
        cosPhi * cosTheta * sinB -
        cosA * cosTheta * sinPhi -
        sinA * sinTheta +
        cosB * (cosA * sinTheta - cosTheta * sinA * sinPhi);

      if (L > 0 && xp >= 0 && xp < width && yp >= 0 && yp < height) {
        const idx = xp + width * yp;
        if (ooz > zBuffer[idx]) {
          zBuffer[idx] = ooz;
          const luminanceIndex = Math.min(11, Math.max(0, Math.floor(L * 8)));
          output[idx] = luminanceChars[luminanceIndex];
        }
      }
    }
  }

  const lines = [];
  for (let j = 0; j < height; j++) {
    lines.push(output.slice(j * width, (j + 1) * width).join(''));
  }
  return lines;
}

/**
 * Renders the ASCII donut as native SVG text elements with smooth, closed-loop 3D spinning motion.
 * Uses exact harmonics (mA = 2, mB = 1) so that the loop transitions from last frame to first frame
 * with zero pause and zero coordinate jump.
 *
 * @param {Object} options
 * @returns {string} SVG markup
 */
export function renderAsciiDonut(options) {
  const {
    angleA = 1.0,
    angleB = 1.0,
    percentage,
    colors,
    x = 35,
    y = 118,
    animated = true,
    frameCount = options.frameCount || (options.fps ? Math.min(180, Math.round(options.fps * (options.duration || 12.0))) : 120),
    duration = options.duration || 12.0
  } = options;

  const textColor = colors.textColor || '#e4e4e7';

  // Harmonic revolutions: A completes 2 turns (4π), B completes 1 turn (2π)
  const mA = 2;
  const mB = 1;

  // Static mode
  if (animated === false) {
    let a = angleA;
    let b = angleB;
    if (typeof percentage === 'number') {
      const p = percentage / 100;
      a = 1.0 + p * TAU * mA;
      b = 1.0 + p * TAU * mB;
    }

    const lines = generateAsciiDonutLines(a, b);
    const tspans = lines.map((line, idx) => {
      const dy = idx === 0 ? '0' : '13.2';
      return `<tspan x="${x}" dy="${dy}">${escapeXml(line)}</tspan>`;
    }).join('');

    return `
      <g id="donut-ascii-panel">
        <text
          x="${x}"
          y="${y}"
          font-family="${FONT_STACK}"
          font-size="11.5"
          fill="${textColor}"
          xml:space="preserve"
          class="terminal-text"
        >${tspans}</text>
      </g>
    `.trim();
  }

  // Pre-calculate exact closed harmonic frames
  const frames = [];
  for (let f = 0; f < frameCount; f++) {
    const a = 1.0 + f * ((TAU * mA) / frameCount);
    const b = 1.0 + f * ((TAU * mB) / frameCount);
    frames.push(generateAsciiDonutLines(a, b));
  }

  const frameGroups = frames.map((lines, i) => {
    // Only the i-th frame has display:inline, all others display:none
    const displayValues = Array.from({ length: frameCount }, (_, j) => (j === i ? 'inline' : 'none')).join(';');
    const initialDisplay = i === 0 ? 'inline' : 'none';

    const tspans = lines.map((line, idx) => {
      const dy = idx === 0 ? '0' : '13.2';
      return `<tspan x="${x}" dy="${dy}">${escapeXml(line)}</tspan>`;
    }).join('');

    return `
      <g id="ascii-donut-frame-${i}" display="${initialDisplay}">
        <animate
          attributeName="display"
          values="${displayValues}"
          dur="${duration}s"
          repeatCount="indefinite"
          calcMode="discrete"
        />
        <text
          x="${x}"
          y="${y}"
          font-family="${FONT_STACK}"
          font-size="11.5"
          fill="${textColor}"
          xml:space="preserve"
          class="terminal-text"
        >${tspans}</text>
      </g>
    `.trim();
  }).join('\n      ');

  return `
    <g id="donut-ascii-panel">
      ${frameGroups}
    </g>
  `.trim();
}

/**
 * Main dispatcher to render Panel A ASCII shapes.
 * Supports:
 * - 'ascii' (3D ASCII donut torus)
 * - 'mobius' (3D ASCII Möbius strip)
 *
 * @param {Object} options
 * @returns {string} SVG markup
 */
export function renderDonut(options) {
  if (options.showDonut === false) {
    return '';
  }

  const mode = String(options.donut || 'ascii').toLowerCase();
  const isMobius = options.mobius === 'ascii' || options.mobius === true || mode === 'mobius' || options.shape === 'mobius';

  if (isMobius) {
    return renderMobiusSvg(options);
  }

  return renderAsciiDonut(options);
}

export default renderDonut;
