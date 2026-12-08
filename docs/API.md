# Dynamic SVG Terminal Card API Documentation

A lightweight, lossless SVG Image API built with Vanilla JavaScript for Node.js and Vercel Serverless Functions. Designed specifically for embedding dynamic Arch Linux terminal neofetch profile cards directly into GitHub `README.md` files.

---

## Endpoint Overview

- **Endpoint**: `/api/card`
- **Base URL (Local)**: `http://localhost:3000/api/card`
- **Base URL (Production)**: `https://<YOUR-PROJECT>.vercel.app/api/card`
- **HTTP Method**: `GET`
- **Response Format**: `image/svg+xml; charset=utf-8`
- **Caching**: CDN `s-maxage=3600` (1 hour), Browser `max-age=1800` (30 min), `stale-while-revalidate=86400` (24 hours)

---

## Quick Start Examples

### 1. Default Card
```markdown
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card)
```

### 2. Custom Role & Numerical Progress
```markdown
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card?role=Full-Stack%20Engineer&percentage=85)
```

### 3. Arch Linux Theme with Custom Tags
```markdown
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card?theme=arch&tag=C&tag=Rust&tag=Assembly&percentage=99)
```

### 4. 3D Spinning ASCII Donut Art Mode
```markdown
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card?donut=ascii&theme=cyberpunk)
```

### 5. Custom Accent and Background Colors
```markdown
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card?bg=0d1117&accent=58a6ff&percentage=64&label=DISK%20USAGE)
```

> **Note:** Profile identity (`name`, `username`, and `socials`) is configured in `src/config/github-profile.js` and cannot be overridden via URL query parameters.

---

## Complete Parameter Schema

All parameters are optional. Missing or invalid parameters automatically fallback to safe default values derived from the original design.

| Parameter | Design Element | Data Type | Default | Allowed Values / Range | Optional | Max Length | Example URL Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `theme` | Entire card color scheme | `string` | `dark` | `dark`, `arch`, `dracula`, `nord`, `cyberpunk`, `monokai`, `light` | Yes | 20 | `theme=arch` |
| `percentage` | Panel A donut progress | `number` | `78` | `0` to `100` (clamped) | Yes | 5 | `percentage=92` |
| `value` | Alias for `percentage` | `number` | `78` | `0` to `100` (clamped) | Yes | 5 | `value=78` |
| `progress` | Alias for `percentage` | `number` | `78` | `0` to `100` (clamped) | Yes | 5 | `progress=60` |
| `donut` | Donut presentation mode | `string` | `circle` | `circle`, `ascii`, `mobius`, `both` | Yes | 10 | `donut=ascii` |
| `mobius` | 3D Möbius strip topology mode | `string` | `false` | `ascii`, `true`, `false` | Yes | 10 | `mobius=ascii` |
| `label` | Donut center sub-label | `string` | `PROGRESS` | Any alphanumeric text | Yes | 16 | `label=CPU%20LOAD` |
| `user` | Header & prompt username | `string` | `yuvraj` | Alphanumeric string | Yes | 24 | `user=alex` |
| `host` | Header hostname after `@` | `string` | `github` | Alphanumeric string | Yes | 24 | `host=workstation` |
| `name` | Info row: Name | `string` | `Yuvraj` | Plain text | Yes | 40 | `name=Alex%20Chen` |
| `role` | Info row: Role | `string` | `Full-Stack Engineer & Orderflow Trader` | Plain text | Yes | 60 | `role=Cloud%20Architect` |
| `os` | Info row: OS | `string` | `Arch Linux x86_64` | Plain text | Yes | 40 | `os=Ubuntu%2024.04%20LTS` |
| `shell` | Info row: Shell | `string` | `bash 5.2.37 (kitty)` | Plain text | Yes | 40 | `shell=zsh%205.9` |
| `languages` | Info row: Languages | `string` | `JS, TS, PY, JAVA, C++` | Comma-separated list | Yes | 60 | `languages=Rust,%20Go,%20TS` |
| `tag` | Repeated language tag | `array` | `['JS','TS','PY','JAVA','C++']` | Multiple `?tag=X&tag=Y` | Yes | 20 | `tag=Rust&tag=Go&tag=Python` |
| `frameworks` | Info row: Frameworks | `string` | `Next.js & Turborepo` | Plain text | Yes | 60 | `frameworks=FastAPI%20%26%20React` |
| `twitter` | Info row: X (Twitter) | `string` | `@whyyuvraj` | Plain text | Yes | 30 | `twitter=@octocat` |
| `reddit` | Info row: Reddit | `string` | `@whyyuvraj` | Plain text | Yes | 30 | `reddit=@developer` |
| `title` | Window title bar text | `string` | `kitty — bash · 80×24` | Plain text | Yes | 50 | `title=alacritty%20%E2%80%94%20zsh` |
| `lastLogin` | Body top status line | `string` | `Last login: Fri Nov 6 20:00 on tty1` | Plain text | Yes | 50 | `lastLogin=Last%20login:%20Today` |
| `welcome` | Footer welcome text | `string` | `Welcome back, <user>` | Plain text | Yes | 50 | `welcome=Ready%20to%20code` |
| `timestamp` | Footer timestamp text | `string` | `Friday 6 November 2026, 20:00` | Plain text | Yes | 50 | `timestamp=Online%20now` |
| `prompt` | Shell command prompt | `string` | `[<user>@archlinux ~]$` | Plain text | Yes | 40 | `prompt=%E2%9E%9C%20~` |
| `bg` | Custom window background | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `bg=0d1117` |
| `headerBg` | Custom header background | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `headerBg=161b22` |
| `borderColor` | Custom window border color | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `borderColor=30363d` |
| `accent` | Custom primary accent | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `accent=1793d1` |
| `textColor` | Custom main text color | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `textColor=c9d1d9` |
| `donutColor` | Donut gradient start color | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `donutColor=38bdf8` |
| `donutColorEnd`| Donut gradient end color | `hex color` | Theme default | Safe 3/6/8-digit hex | Yes | 9 | `donutColorEnd=22c55e` |
| `showLights` | Window traffic light dots | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showLights=false` |
| `showTitle` | Title bar text visibility | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showTitle=false` |
| `showDonut` | Panel A visibility | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showDonut=false` |
| `showPalette` | Color swatches visibility | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showPalette=false` |
| `showFooter` | Footer prompt visibility | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showFooter=false` |
| `showCursor` | Blinking cursor block | `boolean` | `true` | `true`, `false`, `1`, `0` | Yes | 5 | `showCursor=false` |
| `v` | Cache buster identifier | `string/number`| `1` | Any alphanumeric | Yes | 10 | `v=2` |

---

## Donut Progress Mathematical Implementation

The circular donut chart is rendered using genuine SVG vector elements (`<circle>`) with the mathematical circumference formula:

$$\text{circumference} = 2 \times \pi \times \text{radius} = 2 \times \pi \times 80 \approx 502.65$$

$$\text{strokeDashoffset} = \text{circumference} \times \left(1 - \frac{\text{percentage}}{100}\right)$$

- **0%**: `strokeDashoffset = 502.65` (ring is empty)
- **50%**: `strokeDashoffset = 251.33` (halfway filled)
- **78%**: `strokeDashoffset = 110.58` (default state)
- **100%**: `strokeDashoffset = 0.00` (completely full)

---

## 3D ASCII Möbius Strip & Seamless Looping Mathematics

### 1. Topology of the Real Möbius Strip (`?mobius=ascii`)
The Möbius strip is a non-orientable two-dimensional manifold with a single boundary and single continuous surface. For $u \in [0, 2\pi)$ and $v \in [-W, W]$:

$$\mathbf{r}(u, v) = \begin{pmatrix} \left(R + v \cos\frac{u}{2}\right) \cos u \\ \left(R + v \cos\frac{u}{2}\right) \sin u \\ v \sin\frac{u}{2} \end{pmatrix}$$

- **$R$**: Central loop radius ($1.65$).
- **$W$**: Ribbon half-width ($0.65$).
- **$u/2$**: Characteristic half-twist creating the topological single-sided surface.
- **Surface Normal**: $\mathbf{n}(u, v) = \frac{\partial \mathbf{r}}{\partial u} \times \frac{\partial \mathbf{r}}{\partial v}$ calculates two-sided Lambertian illumination $\text{diffuse} = \frac{|\mathbf{n}' \cdot \mathbf{L}|}{\|\mathbf{n}'\| \|\mathbf{L}\|}$.
- **Z-Buffering**: Discrete inverse-depth buffer $ooz = \frac{1}{\text{camera} + z'}$ guarantees exact front/back occlusion.

### 2. Closed-Loop Harmonic Motion (Zero Stutter / Seamless Orbit)
To eliminate the hitch/stutter caused by incomplete rotation periods:
In an animation of $N$ frames, the rotation angles $(A, B, C)$ follow exact integer harmonic revolutions:

$$\theta(k) = \theta_0 + k \cdot \frac{2\pi \cdot m}{N}, \quad k \in \{0, 1, \dots, N-1\}$$

When transitioning from frame $N-1$ back to frame $0$, the angular displacement is:

$$\theta(0) + 2\pi m - \theta(N-1) = \frac{2\pi \cdot m}{N} = \Delta \theta$$

The loop boundary has identical velocity to every interior frame transition, producing a 100% mathematically seamless infinite loop.

---

## Built-In Themes

Select any theme with `?theme=<name>`:

1. **`dark` (Default)**: Deep carbon `#0c0c0e`, zinc `#18181b`, neon sky accent `#38bdf8`.
2. **`arch`**: Signature Arch Linux navy `#0d1117`, cyan `#1793d1`, bright terminal green.
3. **`dracula`**: Iconic vampire palette `#282a36`, purple accent `#bd93f9`, pink `#ff79c6`.
4. **`nord`**: Arctic night `#2e3440`, frost blue `#88c0d0`, snow white text `#d8dee9`.
5. **`cyberpunk`**: High-contrast neon `#0b0e14`, radioactive green `#00ff9f`, cyber yellow `#fcee0a`.
6. **`monokai`**: Classic code editor `#272822`, warm cyan `#66d9ef`, bright green `#a6e22e`.
7. **`light`**: Crisp daylight white `#ffffff`, slate `#f4f4f5`, deep cobalt `#0284c7`.

---

## Security & Sanitization

1. **XML Entity Escaping**: All user inputs (`&`, `<`, `>`, `"`, `'`) are strictly escaped before SVG interpolation, preventing tag injection or script injection.
2. **Color Allowlist Regex**: Custom color parameters must match `/^#([0-9a-fA-F]{3,8})$/`. Arbitrary CSS statements or JavaScript URIs are strictly rejected.
3. **Value Clamping**: Numerical percentages are hard-clamped between `0` and `100`.
4. **Buffer Truncation**: Text parameters are capped at safe lengths (20-60 characters) to prevent card layout breakage.
5. **Zero Dependencies**: Pure vanilla JavaScript running on native Node.js and Vercel Serverless runtime.

---

## GitHub README Integration & Caching

GitHub proxies external images through its `camo` CDN (`camo.githubusercontent.com`). To force GitHub's cache to fetch the latest version when updating your parameters, append a version query parameter:

```markdown
<!-- Default Card -->
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card)

<!-- Custom Parameters with Cache Buster -->
![Terminal Card](https://<YOUR-PROJECT>.vercel.app/api/card?user=yuvraj&percentage=85&theme=arch&v=2)
```

---

## Local Development & Testing

Run unit tests:
```bash
npm test
```

Start the local server:
```bash
npm run dev
```

Test with curl:
```bash
curl -I http://localhost:3000/api/card

curl -G http://localhost:3000/api/card \
  --data-urlencode "name=Yuvraj" \
  --data-urlencode "role=Trader" \
  --data-urlencode "value=78" \
  --data-urlencode "theme=dark"
```

---

## Deployment to Vercel

Deploy directly using the Vercel CLI:
```bash
vercel
```

For production deployment:
```bash
vercel --prod
```

