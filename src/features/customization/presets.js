/**
 * Customization Presets & Options
 */

export const DEFAULT_CUSTOMIZATION = {
  name: 'Octocat',
  username: 'octocat',
  socials: [
    { platform: 'GitHub', handle: 'github.com/octocat' },
    { platform: 'X (Twitter)', handle: '@github' }
  ],
  theme: 'dark',
  donut: 'ascii',
  speed: 'fast',
  osName: 'archlinux',
  osLabel: 'Arch Linux x86_64',
  role: 'Full-Stack Engineer',
  skills: 'Docker, Linux, Systems, Rust',
  languages: 'TypeScript, Go, Python',
  frameworks: 'Next.js, React, Node.js'
};

export const THEME_OPTIONS = [
  { value: 'dark', label: 'Dark (Default)' },
  { value: 'arch', label: 'Arch Linux' },
  { value: 'nord', label: 'Nord' },
  { value: 'dracula', label: 'Dracula' },
  { value: 'cyberpunk', label: 'Cyberpunk' },
  { value: 'monokai', label: 'Monokai' },
  { value: 'light', label: 'Light' }
];

export const SHAPE_OPTIONS = [
  { value: 'ascii', label: '3D ASCII Torus' },
  { value: 'mobius', label: '3D Möbius Strip' }
];

export const SPEED_OPTIONS = [
  { value: 'fast', label: 'Fast (6s · 60fps)' },
  { value: 'medium', label: 'Medium (12s · 60fps)' },
  { value: 'slow', label: 'Slow (18s · 60fps)' }
];
