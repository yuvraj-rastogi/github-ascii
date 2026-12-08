/**
 * Input validation and sanitization utilities for query parameters and configuration.
 */

/**
 * Clamps a number between a minimum and maximum value.
 *
 * @param {any} val - The input value to clamp
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @param {number} defaultVal - Fallback default value if invalid
 * @returns {number}
 */
export function clamp(val, min, max, defaultVal) {
  if (val === undefined || val === null || val === '') {
    return defaultVal;
  }
  const num = Number(val);
  if (Number.isNaN(num)) {
    return defaultVal;
  }
  return Math.min(Math.max(num, min), max);
}

/**
 * Sanitizes and truncates a string to prevent layout distortion.
 *
 * @param {any} val - The input string
 * @param {number} maxLength - Maximum allowed length
 * @param {string} defaultVal - Fallback default
 * @returns {string}
 */
export function sanitizeString(val, maxLength = 64, defaultVal = '') {
  if (val === undefined || val === null) {
    return defaultVal;
  }
  const str = String(val).trim();
  if (str.length === 0) {
    return defaultVal;
  }
  return str.length > maxLength ? str.slice(0, maxLength) : str;
}

/**
 * Parses a boolean parameter safely.
 *
 * @param {any} val
 * @param {boolean} defaultVal
 * @returns {boolean}
 */
export function parseBoolean(val, defaultVal = true) {
  if (val === undefined || val === null || val === '') {
    return defaultVal;
  }
  const s = String(val).toLowerCase().trim();
  if (s === 'true' || s === '1' || s === 'yes' || s === 'on') {
    return true;
  }
  if (s === 'false' || s === '0' || s === 'no' || s === 'off') {
    return false;
  }
  return defaultVal;
}

/**
 * Parses array/list parameters supporting both repeated parameters
 * (e.g., ?tag=JS&tag=TS) and comma-separated values (e.g., ?tag=JS,TS).
 *
 * @param {URLSearchParams} searchParams
 * @param {string} key
 * @param {string[]} defaultVal
 * @param {number} [maxItems=10]
 * @param {number} [maxItemLength=32]
 * @returns {string[]}
 */
export function parseArray(searchParams, key, defaultVal = [], maxItems = 10, maxItemLength = 32) {
  if (!searchParams) return defaultVal;

  const rawValues = searchParams.getAll(key);
  if (!rawValues || rawValues.length === 0) {
    return defaultVal;
  }

  const items = [];
  for (const raw of rawValues) {
    if (typeof raw === 'string' && raw.includes(',')) {
      items.push(...raw.split(',').map(s => s.trim()).filter(Boolean));
    } else if (raw && String(raw).trim()) {
      items.push(String(raw).trim());
    }
  }

  if (items.length === 0) {
    return defaultVal;
  }

  return items
    .slice(0, maxItems)
    .map(item => item.slice(0, maxItemLength));
}
