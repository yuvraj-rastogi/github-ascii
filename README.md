# Github ASCII

Lossless, configurable 3D ASCII SVG terminal profile card generator for GitHub READMEs.

## Features

- Pure SVG output (`940 × 540`) with zero raster images or `<foreignObject>`
- 3D animated ASCII torus and 3D Möbius strip modes
- Seven built-in terminal themes (`dark`, `arch`, `nord`, `dracula`, `cyberpunk`, `monokai`, `light`)
- Full profile, OS (`os_name`, `os_label`), socials, and metadata customization via UI or URL parameters
- Interactive UI for live previewing and exporting Markdown, HTML, URL, or `.svg` files
- Zero runtime dependencies; runs on Node.js (`>=18`) and Vercel Serverless Functions

## Installation

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

## Usage

### Local Development

```bash
npm run dev
```

Open `http://127.0.0.1:3000/` to customize your card, preview the live SVG, and copy the embed snippet.

The SVG endpoint is available at `http://127.0.0.1:3000/api/card`.

### Embed in a GitHub README

```markdown
![Github ASCII](https://<your-deployment>.vercel.app/api/card?name=Octocat&user=octocat&os_name=archlinux&os_label=Arch%20Linux%20x86_64&donut=ascii&speed=fast&theme=dark)
```

### Query Parameters

| Parameter | Description | Example |
| :--- | :--- | :--- |
| `name` | Display name in `Name` row and `Welcome, <name>` footer | `name=Ada%20Lovelace` |
| `user` | GitHub username in `<user>@github` and prompt | `user=ada` |
| `os_name` | Hostname used in terminal prompt (`[<user>@<os_name> ~]$`) | `os_name=nixos` |
| `os_label` | OS string displayed in the `OS` row | `os_label=NixOS%2024.11` |
| `social` | Repeatable `Platform:Handle` social row | `social=GitHub:github.com/ada` |
| `theme` | Color preset (`dark`, `arch`, `nord`, `dracula`, `cyberpunk`, `monokai`, `light`) | `theme=nord` |
| `donut` | ASCII shape (`ascii`, `mobius`) | `donut=mobius` |
| `speed` | Animation speed (`fast`, `medium`, `slow`) | `speed=fast` |
| `role` | Role/title row | `role=Systems%20Engineer` |
| `skills` | Comma-separated skills list | `skills=Docker,Linux,Rust` |
| `languages` | Comma-separated languages list | `languages=TypeScript,Go` |
| `frameworks` | Comma-separated frameworks list | `frameworks=Next.js,Node.js` |

See [`docs/API.md`](docs/API.md) for the full parameter reference.

### Build & Test

```bash
npm test
npm run build
```

---

## Adding Custom ASCII Shapes

You can extend Github ASCII with your own **static** or **animated** ASCII shapes. Panel A (the left side of the card) renders a `44 × 22` character grid at `x="35"`, `y="118"` with `font-size="11.5"` and `lineHeight = 13.5`.

### 1. Create a Static ASCII Shape

Create a new generator file in `src/features/svg-generator/`, for example `src/features/svg-generator/cube.js`:

```js
import { escapeXml } from '../../utils/escapeXml.js';
import { FONT_STACK } from './typography.js';

const STATIC_LINES = [
  '              +----------------+            ',
  '             /|               /|            ',
  '            / |              / |            ',
  '           +----------------+  |            ',
  '           |  |             |  |            ',
  '           |  +-------------|--+            ',
  '           | /              | /             ',
  '           |/               |/              ',
  '           +----------------+               '
];

export function renderCubeSvg({ colors, x = 35, y = 118 }) {
  const textColor = colors.textColor || '#e4e4e7';
  const lineHeight = 13.5;

  const tspans = STATIC_LINES.map((line, rowIdx) => {
    const rowY = y + rowIdx * lineHeight;
    return `<tspan x="${x}" y="${rowY}" xml:space="preserve">${escapeXml(line)}</tspan>`;
  }).join('');

  return `
    <g id="cube-ascii-panel">
      <text
        font-family="${FONT_STACK}"
        font-size="11.5"
        fill="${textColor}"
        xml:space="preserve"
      >${tspans}</text>
    </g>
  `.trim();
}
```

### 2. Create an Animated ASCII Shape

GitHub strips `<script>` tags from SVGs, so animations must use native SVG SMIL (`<animate>`). Generate `frameCount` discrete frames (e.g., `60` for `speed=fast`, `120` for `medium`/`slow`) and step their `opacity` using `calcMode="discrete"`:

```js
import { escapeXml } from '../../utils/escapeXml.js';
import { FONT_STACK } from './typography.js';

const TAU = Math.PI * 2;

function generateFrameLines(angle) {
  const width = 44;
  const height = 22;
  const lines = [];
  // Compute your 44x22 ASCII frame for `angle`
  for (let row = 0; row < height; row++) {
    lines.push(' '.repeat(width));
  }
  return lines;
}

export function renderAnimatedShapeSvg(options) {
  const {
    colors,
    x = 35,
    y = 118,
    animated = true,
    frameCount = 60,
    duration = 6.0
  } = options;

  const textColor = colors.textColor || '#e4e4e7';
  const lineHeight = 13.5;
  const count = animated ? Math.max(12, Math.min(180, frameCount)) : 1;

  const frameElements = [];
  for (let f = 0; f < count; f++) {
    // Use integer multiples of TAU so the last frame loops seamlessly to frame 0
    const angle = (f / count) * TAU;
    const lines = generateFrameLines(angle);

    const tspans = lines.map((line, rowIdx) => {
      const rowY = y + rowIdx * lineHeight;
      return `<tspan x="${x}" y="${rowY}" xml:space="preserve">${escapeXml(line)}</tspan>`;
    }).join('');

    if (count === 1) {
      frameElements.push(`
        <text font-family="${FONT_STACK}" font-size="11.5" fill="${textColor}" xml:space="preserve">${tspans}</text>
      `.trim());
      break;
    }

    const tStart = (f / count).toFixed(4);
    const tEnd = ((f + 1) / count).toFixed(4);
    const keyTimes = f === 0 ? `0;${tEnd};1` : `0;${tStart};${tEnd};1`;
    const values = f === 0 ? '1;0;0' : '0;1;0;0';

    frameElements.push(`
      <g opacity="${f === 0 ? '1' : '0'}">
        <animate
          attributeName="opacity"
          values="${values}"
          keyTimes="${keyTimes}"
          dur="${duration}s"
          calcMode="discrete"
          repeatCount="indefinite"
        />
        <text font-family="${FONT_STACK}" font-size="11.5" fill="${textColor}" xml:space="preserve">${tspans}</text>
      </g>
    `.trim());
  }

  return `<g id="custom-ascii-panel">${frameElements.join('\n')}</g>`;
}
```

### 3. Register the Shape

1. **Dispatcher** — Import your renderer in [`src/features/svg-generator/donut.js`](src/features/svg-generator/donut.js) and handle its mode in `renderDonut(options)`:
   ```js
   if (mode === 'cube') {
     return renderCubeSvg(options);
   }
   ```
2. **API Allowlist** — Add `'cube'` to the allowed `donut` values in [`api/card.js`](api/card.js):
   ```js
   let donut = ['ascii', 'mobius', 'cube'].includes(donutMode) ? donutMode : DEFAULTS.donut;
   ```
3. **Frontend Dropdown** — Add `{ value: 'cube', label: '3D Cube' }` to `SHAPE_OPTIONS` in [`src/features/customization/presets.js`](src/features/customization/presets.js).
4. **Verify** — Run `npm test` and preview at `http://127.0.0.1:3000/api/card?donut=cube`.

---

## Project Structure

```text
.
├── api/
│   ├── card.js                 # Serverless SVG endpoint (/api/card)
│   └── index.js                # Root /api re-export
├── docs/
│   └── API.md                  # Query parameter reference
├── public/
│   ├── assets/
│   │   ├── favicon.svg         # Browser favicon
│   │   └── logo.svg            # Header brand mark
│   └── index.html              # App entry HTML
├── scripts/
│   └── build.js                # Copies client modules to public/src for deployment
├── src/
│   ├── components/             # UI components (Controls, Inputs, Layout, Preview)
│   ├── config/                 # Defaults and parameter schema
│   ├── features/
│   │   ├── customization/      # Presets and URL query builder
│   │   └── svg-generator/      # Pure SVG, ASCII donut, and Möbius renderers
│   ├── services/               # Client SVG preview and download service
│   ├── styles/                 # Modular CSS
│   ├── utils/                  # Validation, colors, XML escaping, DOM helpers
│   ├── App.js                  # Application controller
│   └── main.js                 # Browser entry point
├── tests/
│   └── card.test.js            # Unit and integration tests
├── .env.example
├── LICENSE
├── package.json
└── vercel.json
```

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-change`).
3. Run `npm test` to verify all checks pass.
4. Open a pull request with a clear description of your changes.

## License

[MIT](LICENSE)
