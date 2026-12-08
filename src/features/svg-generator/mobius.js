/**
 * 3D Möbius Strip ASCII Art Generator for the Terminal Card SVG API.
 * 
 * Mathematical Topology:
 * - Central circle of radius R with a ribbon of width 2W.
 * - The characteristic half-twist angle is u / 2 for u in [0, 2π).
 * - Closed non-orientable surface with a single continuous boundary and single side.
 * - Exact closed harmonic rotation for perfectly seamless infinite looping.
 */

import { escapeXml } from '../../utils/escapeXml.js';
import { FONT_STACK } from './typography.js';

const TAU = Math.PI * 2;
const CHARS = ".,-~:;=!*#$@";
const LIGHT = [0, 1, -1];
const LIGHT_LEN = Math.hypot(...LIGHT);

/**
 * 3D Euler angle rotation (X -> Y -> Z)
 */
function rotate3D(x, y, z, rx, ry, rz) {
  // X rotation
  const cosRx = Math.cos(rx), sinRx = Math.sin(rx);
  const y1 = y * cosRx - z * sinRx;
  const z1 = y * sinRx + z * cosRx;

  // Y rotation
  const cosRy = Math.cos(ry), sinRy = Math.sin(ry);
  const x2 = x * cosRy + z1 * sinRy;
  const z2 = -x * sinRy + z1 * cosRy;

  // Z rotation
  const cosRz = Math.cos(rz), sinRz = Math.sin(rz);
  const x3 = x2 * cosRz - y1 * sinRz;
  const y3 = x2 * sinRz + y1 * cosRz;

  return [x3, y3, z2];
}

/**
 * Generates an ASCII frame of the 3D Möbius Strip.
 *
 * @param {number} A - Rotation angle X
 * @param {number} B - Rotation angle Y
 * @param {number} C - Rotation angle Z
 * @param {number} [width=44] - Number of ASCII character columns
 * @param {number} [height=22] - Number of ASCII character rows
 * @param {number} [scaleX=42] - Horizontal projection scale
 * @param {number} [scaleY=21] - Vertical projection scale
 * @returns {string[]} Array of lines
 */
export function generateMobiusLines(
  A = 0.35,
  B = 0.25,
  C = 0,
  width = 44,
  height = 22,
  scaleX = 42,
  scaleY = 21
) {
  const R = 1.65;  // Major loop radius
  const W = 0.65;  // Ribbon half-width
  const camera = 5.5;

  const output = new Array(width * height).fill(" ");
  const zBuffer = new Array(width * height).fill(-Infinity);

  // Surface sampling steps
  const uStep = 0.025;
  const vStep = 0.025;

  for (let u = 0; u < TAU; u += uStep) {
    const cu = Math.cos(u);
    const su = Math.sin(u);

    const half = u / 2;
    const ch = Math.cos(half);
    const sh = Math.sin(half);

    for (let v = -W; v <= W; v += vStep) {
      const radius = R + v * ch;

      // Parametric coordinates of the Möbius strip in 3D
      const x = radius * cu;
      const y = radius * su;
      const z = v * sh;

      // Surface tangent vectors: du = dr/du, dv = dr/dv
      const du = [
        -0.5 * v * sh * cu - radius * su,
        -0.5 * v * sh * su + radius * cu,
        0.5 * v * ch
      ];

      const dv = [
        ch * cu,
        ch * su,
        sh
      ];

      // Surface normal vector = du x dv
      const nx = du[1] * dv[2] - du[2] * dv[1];
      const ny = du[2] * dv[0] - du[0] * dv[2];
      const nz = du[0] * dv[1] - du[1] * dv[0];

      // Apply 3D rotation
      const [rx, ry, rz] = rotate3D(x, y, z, A, B, C);
      const [rnx, rny, rnz] = rotate3D(nx, ny, nz, A, B, C);

      // Perspective projection
      const depth = camera + rz;
      if (depth <= 0.1) continue;

      const ooz = 1 / depth;

      const xp = Math.floor(width / 2 + scaleX * ooz * rx);
      const yp = Math.floor(height / 2 - scaleY * ooz * ry);

      if (xp < 0 || xp >= width || yp < 0 || yp >= height) continue;

      const idx = xp + width * yp;

      // Depth buffering (closer surface wins)
      if (ooz <= zBuffer[idx]) continue;
      zBuffer[idx] = ooz;

      // Two-sided surface lighting using dot product with light source
      const normalLen = Math.hypot(rnx, rny, rnz);
      if (normalLen === 0) continue;

      const diffuse = Math.abs(
        (rnx * LIGHT[0] + rny * LIGHT[1] + rnz * LIGHT[2]) / (normalLen * LIGHT_LEN)
      );

      // Ambient + diffuse lighting intensity
      const intensity = 0.15 + diffuse * 0.85;
      const charIndex = Math.min(
        CHARS.length - 1,
        Math.floor(intensity * (CHARS.length - 1))
      );

      output[idx] = CHARS[charIndex];
    }
  }

  const lines = [];
  for (let j = 0; j < height; j++) {
    lines.push(output.slice(j * width, (j + 1) * width).join(""));
  }
  return lines;
}

/**
 * Renders the Möbius strip into SVG with mathematical seamless periodic looping.
 *
 * @param {Object} options
 * @returns {string} SVG markup
 */
export function renderMobiusSvg(options) {
  const {
    colors,
    x = 35,
    y = 118,
    animated = true,
    percentage,
    frameCount = options.frameCount || (options.fps ? Math.min(180, Math.round(options.fps * (options.duration || 12.0))) : 120),
    duration = options.duration || 12.0
  } = options;

  const textColor = colors.textColor || '#e4e4e7';

  // Harmonic multiplier for seamless topological loop:
  // mA = 2, mB = 1, mC = 1 ensures that after frameCount steps,
  // (A, B, C) returns exactly to (A0, B0, C0) mod 2pi with zero visual seam.
  const mA = 2;
  const mB = 1;
  const mC = 1;

  const A0 = 0.35;
  const B0 = 0.25;
  const C0 = 0.0;

  // Static mode
  if (animated === false) {
    let a = A0;
    let b = B0;
    let c = C0;

    if (typeof percentage === 'number') {
      const p = percentage / 100;
      a = A0 + p * TAU * mA;
      b = B0 + p * TAU * mB;
      c = C0 + p * TAU * mC;
    }

    const lines = generateMobiusLines(a, b, c);
    const tspans = lines.map((line, idx) => {
      const dy = idx === 0 ? '0' : '13.2';
      return `<tspan x="${x}" dy="${dy}">${escapeXml(line)}</tspan>`;
    }).join('');

    return `
      <g id="mobius-ascii-panel">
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

  // Pre-render the seamless periodic frame sequence
  const frames = [];
  for (let f = 0; f < frameCount; f++) {
    const a = A0 + f * ((TAU * mA) / frameCount);
    const b = B0 + f * ((TAU * mB) / frameCount);
    const c = C0 + f * ((TAU * mC) / frameCount);
    frames.push(generateMobiusLines(a, b, c));
  }

  const frameGroups = frames.map((lines, i) => {
    // Discreet SMIL step sequence: exactly 1 frame visible per interval
    const displayValues = Array.from({ length: frameCount }, (_, j) => (j === i ? 'inline' : 'none')).join(';');
    const initialDisplay = i === 0 ? 'inline' : 'none';

    const tspans = lines.map((line, idx) => {
      const dy = idx === 0 ? '0' : '13.2';
      return `<tspan x="${x}" dy="${dy}">${escapeXml(line)}</tspan>`;
    }).join('');

    return `
      <g id="mobius-frame-${i}" display="${initialDisplay}">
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
    <g id="mobius-ascii-panel">
      ${frameGroups}
    </g>
  `.trim();
}

export default renderMobiusSvg;

