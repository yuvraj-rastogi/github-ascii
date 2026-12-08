/**
 * Default configuration for the Github ASCII SVG Terminal Card.
 */

export const DEFAULTS = {
  // Theme and Canvas
  theme: 'dark',
  width: 940,
  height: 540,

  // Window Title Bar
  title: 'kitty — bash · 80×24',
  showLights: true,
  showTitle: true,

  // Terminal Body Header
  lastLogin: '',
  showLastLogin: false,

  // Panel A: 3D ASCII Shape
  donut: 'ascii', // 'ascii' | 'mobius'
  angleA: 1.0,
  angleB: 1.0,
  showDonut: true,
  fps: 60,
  frameCount: 60,
  duration: 6.0,
  speed: 'fast',

  // Panel B: Profile & System Metadata
  user: 'octocat',
  host: 'github',
  name: 'Octocat',
  osName: 'archlinux',
  osLabel: 'Arch Linux x86_64',
  separator: '-------------------',
  shell: 'bash 5.2.37 (kitty)',
  role: 'Full-Stack Engineer',
  skills: 'Docker, Linux, Systems, Rust',
  languages: 'TypeScript, Go, Python',
  frameworks: 'Next.js, React, Node.js',
  socials: [
    { platform: 'GitHub', handle: 'github.com/octocat' },
    { platform: 'X (Twitter)', handle: '@github' }
  ],
  showPalette: true,
  palette: ['#ef4444', '#22c55e', '#eab308', '#38bdf8', '#a855f7', '#14b8a6', '#e4e4e7'],

  // Terminal Footer & Prompt
  timestamp: '',
  showCursor: true,
  showFooter: true
};

export default DEFAULTS;
