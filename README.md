# GoEmonPro — Ultra-Premium Luxury Portfolio

A ground-up, cinematic dark-luxury portfolio for **GoEmonPro** — built to feel
like a $5–10k agency site (Apple / Tesla / Linear / Awwwards inspired), not a
template. React, Vite, Tailwind CSS, Framer Motion. No Bootstrap, no stock
UI kits.

## Tech Stack

- **React 18** — component architecture
- **Vite** — build tool & dev server
- **Tailwind CSS** — utility-first styling with a custom ruby/chrome design system
- **Framer Motion** — 3D tilt, scroll reveals, stacked carousel, custom cursor
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Design System

**Color tokens** (`tailwind.config.js` → `theme.extend.colors`):

| Token | Value | Use |
|---|---|---|
| `bg` | `#050505` | Primary background |
| `bg-secondary` | `#0B0607` | Secondary background |
| `ruby` | `#9a0f24` (glow `#ff2b4d`, bright `#ff5470`, deep `#2b040c`) | Accent — Dark Ruby Red |
| `chrome` | `#c9ced6` (bright `#f4f6f9`, dim `#6f7580`) | Highlight — Chrome Silver |
| `ink` | white (muted `#a6a6ac`, faint `#6c6c72`) | Text |

**Fonts:** Space Grotesk (display/headings) + General Sans / Satoshi (body),
loaded via Google Fonts + Fontshare in `index.html`.

**Global atmosphere** (`src/components/AmbientBackground.jsx`): deep black
base with a whisper of ruby at the very top (not a flat red wash), a barely
visible animated grid, five large soft layered light blobs positioned
behind key sections for depth, a mouse-follow ruby glow, a lightweight
canvas particle field, SVG noise texture, and a stronger cinematic vignette
— fixed behind every section so the background never feels empty or flat.

**Cursor** (`src/components/CustomCursor.jsx`): the native OS cursor stays
fully visible and functional — nothing is hidden or replaced. A small
trailing red glow follows the pointer and grows on interactive hover, and
clicks produce a soft expanding ripple. Auto-disables on touch devices
(checks `(hover: hover) and (pointer: fine)`), so mobile is unaffected and
nothing adds input lag.

**Magnetic buttons** (`src/components/Magnetic.jsx`): a small reusable
wrapper that gives primary CTAs (Hero, Navbar, Pricing, Reviews, Contact) a
subtle pull toward the cursor on hover — disabled on touch devices.

## Project Structure

```
goemonpro/
├── public/
│   ├── favicon-32.png / favicon-192.png / favicon-512.png   (from the EM logo)
│   ├── og-image.jpg               ← social share preview (EM logo + ruby palette)
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── logo/
│   │   │   └── em-logo.png         ← your EM monogram, transparent cutout
│   │   ├── profile/
│   │   │   └── portrait.jpg        ← CEO-style graded portrait, red rim light
│   │   └── reviews/                ← real Fiverr review screenshots
│   ├── components/
│   │   ├── AmbientBackground.jsx   (deep layered lighting, subtle grid, particles, noise)
│   │   ├── CustomCursor.jsx        (native cursor + red glow trail + click ripple)
│   │   ├── Magnetic.jsx            (reusable magnetic-hover wrapper for CTAs)
│   │   ├── Navbar.jsx              (glass, active-section indicator, light sweep)
│   │   ├── Hero.jsx                (EM logo centerpiece — static orientation, float, shine, reflection)
│   │   ├── About.jsx               (portrait glass card, chrome corners)
│   │   ├── WhyChooseMe.jsx
│   │   ├── Services.jsx
│   │   ├── Reviews.jsx             (3D stacked glass carousel, real screenshots)
│   │   ├── Pricing.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx              (EM logo, glass panel, chrome border)
│   │   ├── FloatingWhatsApp.jsx
│   │   ├── BackToTop.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── Reveal.jsx              (fade / blur / scale scroll-reveal variants)
│   ├── siteConfig.js               (brand name, links, nav — single source of truth)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## The EM Logo — Hero Treatment

The hero's large photo has been removed entirely; the EM monogram (matte
black/titanium with chrome edges and a dark-ruby glass center, transparent
background) is now the main visual. It:

- Rotates slowly (10s, linear, continuous)
- Floats vertically (6s ease-in-out loop)
- Tilts in 3D toward the pointer (`rotateX`/`rotateY` driven by mouse position,
  disabled on touch)
- Has a soft breathing glow (opacity + scale pulse behind it)
- Sits above small floating red particles and a cinematic contact shadow

No ring, no play button — kept minimal per the brief. To swap the logo later,
replace `src/assets/logo/em-logo.png` (a transparent PNG cutout works best)
and it updates everywhere (Hero, Navbar, Footer, preloader, favicons).

## Portrait — About Section

`src/assets/profile/portrait.jpg` was color-graded from the original photo:
shadow tones pulled toward dark ruby, highlights lifted slightly toward cool
chrome, gentle bilateral smoothing + sharpening for a clean but natural CEO
portrait look, and a soft red rim light along one edge — all while keeping
the actual face unchanged. It sits in a glass card with chrome corner
accents, a hover lift, and a reflection sweep.

## Reviews — 3D Stacked Glass Carousel

Real Fiverr screenshots (`src/assets/reviews/`) power a phone-style glass
frame with two ghost cards stacked behind it for depth, chrome corner
accents, a chrome sweep highlight, autoplay (6.5s), manual arrows, and dot
navigation. Nothing fabricated — screenshots only.

## Customization

- **Contact links & brand info** — `src/siteConfig.js`
- **Logo** — `src/assets/logo/em-logo.png` (also regenerate `public/favicon-*.png`
  and `public/og-image.jpg` if you swap it)
- **Portrait** — `src/assets/profile/portrait.jpg`
- **Review screenshots** — add files to `src/assets/reviews/` and list them
  in the `REVIEWS` array in `src/components/Reviews.jsx`
- **Colors/fonts** — `tailwind.config.js`

## Responsive Design

Mobile-first with a custom `xs` (420px) breakpoint on top of Tailwind's
defaults. Single-column/stacked layouts under 420px, progressively richer
grids at `sm`/`md`/`lg`. The custom cursor and mouse-parallax/tilt effects
auto-disable on touch devices via `(hover: none)` / `(pointer: fine)` media
queries, so nothing mouse-only ships broken on phones. Long content
(emails, review values) uses `truncate` + `min-w-0` so nothing forces
horizontal overflow.

## Performance Notes

- Particle field runs on a single lightweight `<canvas>` with a capped
  device-pixel-ratio and a small particle count (~26) — not DOM-per-particle.
- Mouse-follow effects (background glow, cursor, hero tilt) are gated behind
  `(hover: hover)`/`(hover: none)` checks so they never run on touch devices.
- `prefers-reduced-motion: reduce` collapses all animation durations
  site-wide (see `src/index.css`).
- All imagery (`logo`, `portrait`, `reviews`, `og-image`) is pre-optimized
  and shipped at sane resolutions rather than full camera/export size.

## Notes

- No fake statistics, client counts, review content, or awards anywhere in
  this codebase. Any numbers or testimonials you add should be genuine.
- Deploy to any static host (Vercel, Netlify, Cloudflare Pages, GitHub
  Pages) by running `npm run build` and uploading the generated `dist/`
  folder.
