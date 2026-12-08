/**
 * Complete Parameter Schema for the Terminal Card SVG API.
 */

export const PARAM_SCHEMA = {
  // Theme & Colors
  theme: {
    name: 'theme',
    aliases: [],
    element: '.terminal-window color palette & styling',
    type: 'string',
    default: 'dark',
    allowed: ['dark', 'arch', 'dracula', 'nord', 'cyberpunk', 'monokai', 'light'],
    optional: true,
    maxLength: 20,
    example: 'theme=arch',
    description: 'Color theme preset for background, accent, text, and components.'
  },
  background: {
    name: 'background',
    aliases: ['bg'],
    element: '.terminal-window background-color',
    type: 'string (hex color)',
    default: '#0c0c0e',
    allowed: 'Valid hex color (e.g. #0c0c0e)',
    optional: true,
    maxLength: 9,
    example: 'background=0d1117',
    description: 'Custom hex color for terminal window background.'
  },
  accent: {
    name: 'accent',
    aliases: ['primaryColor'],
    element: '.cli-user-header, .info-key color',
    type: 'string (hex color)',
    default: '#38bdf8',
    allowed: 'Valid hex color (e.g. #38bdf8)',
    optional: true,
    maxLength: 9,
    example: 'accent=38bdf8',
    description: 'Custom primary accent color for headers, keys, and highlights.'
  },
  textColor: {
    name: 'textColor',
    aliases: [],
    element: '.info-val, .welcome-text color',
    type: 'string (hex color)',
    default: '#e4e4e7',
    allowed: 'Valid hex color',
    optional: true,
    maxLength: 9,
    example: 'textColor=f4f4f5',
    description: 'Custom color for primary value text and labels.'
  },

  // Donut & Numerical Progress
  percentage: {
    name: 'percentage',
    aliases: ['value', 'progress', 'score'],
    element: 'Panel A: donut progress calculation & center text',
    type: 'number',
    default: 78,
    allowed: '0 to 100',
    optional: true,
    maxLength: 5,
    example: 'percentage=85',
    description: 'Numeric completion percentage (0-100) driving the donut strokeDashoffset.'
  },
  donut: {
    name: 'donut',
    aliases: ['donutType', 'shape'],
    element: 'Panel A: donut presentation mode',
    type: 'string',
    default: 'circle',
    allowed: ['circle', 'ascii', 'mobius', 'both'],
    optional: true,
    maxLength: 10,
    example: 'donut=ascii',
    description: 'Rendering mode for Panel A: circle progress ring, 3D ascii torus, 3D ascii mobius strip, or both.'
  },
  mobius: {
    name: 'mobius',
    aliases: [],
    element: 'Panel A: 3D ASCII Möbius Strip topology mode',
    type: 'string',
    default: 'false',
    allowed: ['ascii', 'true', 'false'],
    optional: true,
    maxLength: 10,
    example: 'mobius=ascii',
    description: 'Renders the 3D ASCII Möbius Strip featuring half-twist non-orientable topology and seamless closed-loop rotation.'
  },
  label: {
    name: 'label',
    aliases: ['donutLabel'],
    element: 'Panel A: center label below percentage',
    type: 'string',
    default: 'PROGRESS',
    allowed: 'Any alphanumeric text',
    optional: true,
    maxLength: 16,
    example: 'label=STORAGE',
    description: 'Sub-label displayed below the percentage value inside the circular donut.'
  },
  donutColor: {
    name: 'donutColor',
    aliases: [],
    element: 'Panel A: donut progress gradient start color',
    type: 'string (hex color)',
    default: '#38bdf8',
    allowed: 'Valid hex color',
    optional: true,
    maxLength: 9,
    example: 'donutColor=38bdf8',
    description: 'Start color for the donut ring gradient.'
  },
  donutColorEnd: {
    name: 'donutColorEnd',
    aliases: ['secondaryColor'],
    element: 'Panel A: donut progress gradient end color',
    type: 'string (hex color)',
    default: '#22c55e',
    allowed: 'Valid hex color',
    optional: true,
    maxLength: 9,
    example: 'donutColorEnd=22c55e',
    description: 'End color for the donut ring gradient.'
  },

  // Header Bar
  title: {
    name: 'title',
    aliases: [],
    element: '.terminal-title text',
    type: 'string',
    default: 'kitty — bash · 80×24',
    allowed: 'Any string',
    optional: true,
    maxLength: 50,
    example: 'title=kitty%20%E2%80%94%20zsh',
    description: 'Title bar text in the top terminal header.'
  },
  showLights: {
    name: 'showLights',
    aliases: [],
    element: '.traffic-lights (red, yellow, green dots)',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showLights=false',
    description: 'Whether to show the macOS/Linux terminal window control buttons.'
  },
  showTitle: {
    name: 'showTitle',
    aliases: [],
    element: '.terminal-title visibility',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showTitle=true',
    description: 'Whether to render the title bar text.'
  },

  // CLI User Header
  user: {
    name: 'user',
    aliases: ['username'],
    element: '.cli-user-header prefix (before @)',
    type: 'string',
    default: 'yuvraj',
    allowed: 'Any alphanumeric string',
    optional: true,
    maxLength: 24,
    example: 'user=octocat',
    description: 'Username displayed before @ in header and command prompt.'
  },
  host: {
    name: 'host',
    aliases: ['hostname'],
    element: '.cli-user-header suffix (after @)',
    type: 'string',
    default: 'github',
    allowed: 'Any alphanumeric string',
    optional: true,
    maxLength: 24,
    example: 'host=archlinux',
    description: 'Hostname displayed after @ in the CLI header.'
  },

  // Panel B: System / Profile Info Rows
  name: {
    name: 'name',
    aliases: [],
    element: 'Info row "Name"',
    type: 'string',
    default: 'Yuvraj',
    allowed: 'Any string',
    optional: true,
    maxLength: 40,
    example: 'name=Alex%20Chen',
    description: 'Full name displayed in the profile info rows.'
  },
  role: {
    name: 'role',
    aliases: [],
    element: 'Info row "Role"',
    type: 'string',
    default: 'Full-Stack Engineer & Orderflow Trader',
    allowed: 'Any string',
    optional: true,
    maxLength: 60,
    example: 'role=Senior%20DevOps%20Engineer',
    description: 'Job title or role displayed in the profile info rows.'
  },
  os: {
    name: 'os',
    aliases: [],
    element: 'Info row "OS"',
    type: 'string',
    default: 'Arch Linux x86_64',
    allowed: 'Any string',
    optional: true,
    maxLength: 40,
    example: 'os=Ubuntu%2024.04%20LTS',
    description: 'Operating system displayed in the info rows.'
  },
  shell: {
    name: 'shell',
    aliases: [],
    element: 'Info row "Shell"',
    type: 'string',
    default: 'bash 5.2.37 (kitty)',
    allowed: 'Any string',
    optional: true,
    maxLength: 40,
    example: 'shell=zsh%205.9%20(alacritty)',
    description: 'Shell and terminal emulator string.'
  },
  languages: {
    name: 'languages',
    aliases: ['lang'],
    element: 'Info row "Languages" (.tag-badge)',
    type: 'string',
    default: 'JS, TS, PY, JAVA, C++',
    allowed: 'Any string or comma-separated list',
    optional: true,
    maxLength: 60,
    example: 'languages=Rust,%20Go,%20TypeScript',
    description: 'Programming languages list shown highlighted with tagColor.'
  },
  frameworks: {
    name: 'frameworks',
    aliases: [],
    element: 'Info row "Frameworks"',
    type: 'string',
    default: 'Next.js & Turborepo',
    allowed: 'Any string',
    optional: true,
    maxLength: 60,
    example: 'frameworks=React%20%26%20Node.js',
    description: 'Frameworks and tooling in the info rows.'
  },
  twitter: {
    name: 'twitter',
    aliases: ['x'],
    element: 'Info row "X (Twitter)"',
    type: 'string',
    default: '@whyyuvraj',
    allowed: 'Any string',
    optional: true,
    maxLength: 30,
    example: 'twitter=@github',
    description: 'X / Twitter handle.'
  },
  reddit: {
    name: 'reddit',
    aliases: [],
    element: 'Info row "Reddit"',
    type: 'string',
    default: '@whyyuvraj',
    allowed: 'Any string',
    optional: true,
    maxLength: 30,
    example: 'reddit=@reddituser',
    description: 'Reddit profile username handle.'
  },

  // Repeated Tag parameter
  tag: {
    name: 'tag',
    aliases: [],
    element: 'Info row "Languages" override via repeated params',
    type: 'array of strings',
    default: ['JS', 'TS', 'PY', 'JAVA', 'C++'],
    allowed: 'Multiple ?tag=Val items',
    optional: true,
    maxLength: 20,
    example: 'tag=Rust&tag=Go&tag=TS',
    description: 'Repeated query parameter to specify languages or tags individually.'
  },

  // Visual Elements Toggles
  showDonut: {
    name: 'showDonut',
    aliases: [],
    element: 'Panel A visibility',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showDonut=true',
    description: 'Whether to render Panel A (donut component).'
  },
  showPalette: {
    name: 'showPalette',
    aliases: [],
    element: '.color-palette (CLI color boxes)',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showPalette=false',
    description: 'Whether to render the 7 color swatches below the info rows.'
  },
  showFooter: {
    name: 'showFooter',
    aliases: [],
    element: '.terminal-footer (welcome, timestamp, prompt)',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showFooter=true',
    description: 'Whether to render the terminal footer prompt section.'
  },
  showCursor: {
    name: 'showCursor',
    aliases: [],
    element: '.cursor rectangle',
    type: 'boolean',
    default: true,
    allowed: ['true', 'false', '1', '0'],
    optional: true,
    maxLength: 5,
    example: 'showCursor=true',
    description: 'Whether to render the terminal cursor block next to prompt.'
  },

  // Terminal Footer Text
  welcome: {
    name: 'welcome',
    aliases: [],
    element: '.welcome-text',
    type: 'string',
    default: 'Welcome back, yuvraj',
    allowed: 'Any string',
    optional: true,
    maxLength: 50,
    example: 'welcome=Welcome%20back,%20developer',
    description: 'Greeting text in the terminal footer.'
  },
  timestamp: {
    name: 'timestamp',
    aliases: ['time'],
    element: '.timestamp-text',
    type: 'string',
    default: 'Friday 6 November 2026, 20:00',
    allowed: 'Any string or date representation',
    optional: true,
    maxLength: 50,
    example: 'timestamp=Online%20now',
    description: 'Timestamp text displayed above prompt.'
  },
  prompt: {
    name: 'prompt',
    aliases: [],
    element: '.prompt-user',
    type: 'string',
    default: '[yuvraj@archlinux ~]$',
    allowed: 'Any string',
    optional: true,
    maxLength: 40,
    example: 'prompt=%E2%9E%9C%20~',
    description: 'Shell command prompt line prefix.'
  },

  // Cache Busting
  v: {
    name: 'v',
    aliases: ['version'],
    element: 'Cache busting query identifier',
    type: 'string or number',
    default: '1',
    allowed: 'Any string or number',
    optional: true,
    maxLength: 10,
    example: 'v=2',
    description: 'Cache buster parameter for GitHub image proxying.'
  }
};

export default PARAM_SCHEMA;

