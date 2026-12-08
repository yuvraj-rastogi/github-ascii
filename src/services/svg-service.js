/**
 * Client-side SVG Service
 *
 * Coordinates preview URL generation, export snippets, and SVG file downloads.
 */

import { buildCardUrl, buildExportSnippet } from '../features/customization/queryBuilder.js';

export const svgService = {
  /**
   * Returns the relative API URL for live preview rendering.
   *
   * @param {Object} state
   * @returns {string}
   */
  getPreviewUrl(state) {
    return buildCardUrl(state, '');
  },

  /**
   * Returns the formatted export snippet using the current origin.
   *
   * @param {Object} state
   * @param {'markdown'|'html'|'url'} format
   * @returns {string}
   */
  getExportSnippet(state, format) {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return buildExportSnippet(state, format, origin);
  },

  /**
   * Fetches the generated SVG and triggers a browser download.
   *
   * @param {Object} state
   * @returns {Promise<void>}
   */
  async downloadSvg(state) {
    const url = this.getPreviewUrl(state);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch SVG (${response.status})`);
    }
    const svgText = await response.text();
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'ascii-profile-card.svg';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
  }
};

export default svgService;
