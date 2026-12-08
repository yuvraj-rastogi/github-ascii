/**
 * Vercel Serverless Function - Github ASCII SVG Terminal Card API
 * Endpoint: /api/card
 */

import { DEFAULTS } from '../src/config/defaults.js';
import { clamp, sanitizeString, parseBoolean, parseArray } from '../src/utils/validation.js';
import { renderCard } from '../src/features/svg-generator/renderCard.js';

/**
 * Parses ?social=Platform:Handle repeated parameters or JSON/legacy social params.
 *
 * @param {URLSearchParams} searchParams
 * @param {Function} getParam
 * @returns {Array<{ platform: string, handle: string }>}
 */
function parseSocialsParam(searchParams, getParam) {
  if (searchParams.get('socials') === 'none') {
    return [];
  }

  const rawSocials = searchParams.getAll('social');
  if (rawSocials && rawSocials.length > 0) {
    const parsed = [];
    for (const item of rawSocials) {
      const idx = item.indexOf(':');
      if (idx === -1) continue;
      const platform = sanitizeString(item.slice(0, idx), 24, '');
      const handle = sanitizeString(item.slice(idx + 1), 60, '');
      if (platform && handle) {
        parsed.push({ platform, handle });
      }
      if (parsed.length >= 6) break;
    }
    return parsed;
  }

  // Fallback support for ?twitter= / ?x= / ?reddit= query params
  const twitter = sanitizeString(getParam('twitter', ['x']), 40, '');
  const reddit = sanitizeString(getParam('reddit'), 40, '');
  if (twitter || reddit) {
    const list = [];
    if (twitter) list.push({ platform: 'X (Twitter)', handle: twitter });
    if (reddit) list.push({ platform: 'Reddit', handle: reddit });
    return list;
  }

  return DEFAULTS.socials;
}

/**
 * Extracts and validates all query parameters from URLSearchParams against defaults.
 *
 * @param {URLSearchParams} searchParams
 * @returns {Object} Validated configuration object
 */
export function parseCardParams(searchParams) {
  const getParam = (key, aliases = []) => {
    if (searchParams.has(key)) return searchParams.get(key);
    for (const alias of aliases) {
      if (searchParams.has(alias)) return searchParams.get(alias);
    }
    return undefined;
  };

  // ASCII Shape presentation mode ('ascii' | 'mobius')
  const rawDonut = getParam('donut', ['donutType', 'shape']);
  const donutMode = rawDonut ? String(rawDonut).toLowerCase().trim() : DEFAULTS.donut;
  let donut = ['ascii', 'mobius'].includes(donutMode) ? donutMode : DEFAULTS.donut;

  // Dedicated Möbius strip parameter support (?mobius=ascii or ?mobius=true)
  const rawMobius = getParam('mobius');
  const isMobius = rawMobius === 'ascii' || rawMobius === 'true' || rawMobius === '1' || donut === 'mobius';
  if (isMobius) {
    donut = 'mobius';
  }

  // Animation speed control (Options: speed=fast | medium | slow, 60 FPS smooth)
  const rawSpeed = getParam('speed');
  let presetDuration;
  let presetFrames;
  if (rawSpeed === 'slow') {
    presetDuration = 18.0;
    presetFrames = 120;
  } else if (rawSpeed === 'fast') {
    presetDuration = 6.0;
    presetFrames = 60;
  } else if (rawSpeed === 'medium' || rawSpeed === 'original' || rawSpeed === 'normal') {
    presetDuration = 12.0;
    presetFrames = 120;
  }

  const fps = clamp(getParam('fps'), 10, 60, DEFAULTS.fps || 60);
  const duration = clamp(getParam('duration'), 1.0, 30.0, presetDuration || DEFAULTS.duration || 6.0);
  const frameCount = clamp(getParam('frames', ['frameCount']), 12, 180, presetFrames || DEFAULTS.frameCount || 60);

  // Optional metadata fields: if explicitly passed as empty (e.g. ?skills=), keep '' to hide the row
  const parseOptionalField = (key, aliases, maxLen, defaultVal) => {
    const raw = getParam(key, aliases);
    if (raw === undefined) return defaultVal;
    return sanitizeString(raw, maxLen, '');
  };

  const skills = parseOptionalField('skills', ['skill'], 140, DEFAULTS.skills);

  const tagsList = parseArray(searchParams, 'tag', null, 10, 20);
  const languages = tagsList && tagsList.length > 0
    ? tagsList.join(', ')
    : parseOptionalField('languages', ['lang'], 140, DEFAULTS.languages);

  const role = parseOptionalField('role', [], 60, DEFAULTS.role);
  const frameworks = parseOptionalField('frameworks', ['framework'], 140, DEFAULTS.frameworks);

  // Profile & OS metadata
  const rawUser = getParam('user', ['username']);
  const cleanUser = rawUser ? String(rawUser).trim().replace(/^@+/, '') : undefined;
  const user = sanitizeString(cleanUser, 39, DEFAULTS.user);
  const host = sanitizeString(getParam('host', ['hostname']), 24, DEFAULTS.host);
  const name = sanitizeString(getParam('name'), 40, DEFAULTS.name);

  const osName = sanitizeString(getParam('os_name', ['osName']), 30, DEFAULTS.osName);
  const osLabel = sanitizeString(getParam('os_label', ['osLabel', 'os']), 40, DEFAULTS.osLabel);
  const socials = parseSocialsParam(searchParams, getParam);

  const welcome = sanitizeString(getParam('welcome'), 50, `Welcome, ${name}`);
  const prompt = sanitizeString(getParam('prompt'), 40, `[${user}@${osName} ~]$`);

  return {
    // Theme and Canvas
    theme: sanitizeString(getParam('theme'), 20, DEFAULTS.theme),
    background: getParam('background', ['bg']),
    headerBg: getParam('headerBg'),
    borderColor: getParam('borderColor'),
    accent: getParam('accent', ['primaryColor']),
    textColor: getParam('textColor'),
    dimColor: getParam('dimColor'),
    tagColor: getParam('tagColor'),
    promptColor: getParam('promptColor'),
    cursorColor: getParam('cursorColor'),

    // Window Title Bar
    title: sanitizeString(getParam('title'), 50, DEFAULTS.title),
    showLights: parseBoolean(getParam('showLights'), DEFAULTS.showLights),
    showTitle: parseBoolean(getParam('showTitle'), DEFAULTS.showTitle),

    // Terminal Body Header
    lastLogin: sanitizeString(getParam('lastLogin'), 50, DEFAULTS.lastLogin),
    showLastLogin: parseBoolean(getParam('showLastLogin'), DEFAULTS.showLastLogin),

    // Panel A: 3D ASCII Geometry
    donut,
    mobius: isMobius,
    animated: parseBoolean(getParam('animated'), true),
    speed: rawSpeed || DEFAULTS.speed,
    duration,
    fps,
    frameCount,
    angleA: clamp(getParam('angleA'), 0, 100, DEFAULTS.angleA),
    angleB: clamp(getParam('angleB'), 0, 100, DEFAULTS.angleB),
    showDonut: parseBoolean(getParam('showDonut'), DEFAULTS.showDonut),

    // Panel B: Profile & System Metadata
    user,
    host,
    name,
    osName,
    osLabel,
    socials,
    separator: sanitizeString(getParam('separator'), 30, DEFAULTS.separator),
    shell: sanitizeString(getParam('shell'), 40, DEFAULTS.shell),
    role,
    skills,
    languages,
    frameworks,
    showPalette: parseBoolean(getParam('showPalette'), DEFAULTS.showPalette),

    // Terminal Footer & Prompt
    welcome,
    timestamp: '',
    prompt,
    showCursor: parseBoolean(getParam('showCursor'), DEFAULTS.showCursor),
    showFooter: parseBoolean(getParam('showFooter'), DEFAULTS.showFooter)
  };
}

/**
 * Modern Vercel Serverless Function GET Handler (Web Standard Request/Response).
 *
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function GET(request) {
  if (request.method && request.method !== 'GET') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'GET' }
    });
  }

  try {
    const url = new URL(request.url, 'http://localhost');
    const config = parseCardParams(url.searchParams);
    const svg = renderCard(config);

    return new Response(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=1200',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline';",
        'X-Content-Type-Options': 'nosniff'
      }
    });
  } catch (error) {
    const fallbackSvg = renderCard(DEFAULTS);
    return new Response(fallbackSvg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'no-cache'
      }
    });
  }
}

/**
 * Universal Node.js Serverless Handler fallback (for local dev server & legacy Vercel runtime).
 *
 * @param {Object} req - HTTP incoming message or Request
 * @param {Object} res - ServerResponse
 */
export default async function handler(req, res) {
  if (typeof Request !== 'undefined' && req instanceof Request) {
    return GET(req);
  }

  if (req.method && req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    res.end('Method Not Allowed');
    return;
  }

  try {
    const protocol = (req.headers && req.headers['x-forwarded-proto']) || 'http';
    const host = (req.headers && req.headers.host) || 'localhost';
    const url = new URL(req.url, `${protocol}://${host}`);

    const config = parseCardParams(url.searchParams);
    const svg = renderCard(config);

    res.statusCode = 200;
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600, stale-while-revalidate=1200');
    res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline';");
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(svg);
  } catch (error) {
    const fallbackSvg = renderCard(DEFAULTS);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.end(fallbackSvg);
  }
}
