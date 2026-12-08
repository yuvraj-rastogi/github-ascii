/**
 * Safely escapes characters that have special meaning in XML/SVG.
 *
 * @param {any} str - The input string or value to escape
 * @returns {string} - The escaped string safe for SVG text nodes and attributes
 */
export function escapeXml(str) {
  if (str === null || str === undefined) {
    return '';
  }

  const s = String(str);

  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default escapeXml;

