# Lunen Website — Next.js Restructure Design

## Overview

Restructure the Lunen artist website from a single 1200-line HTML file into a Next.js App Router project with Tailwind CSS. The entire visual design, animations, and aesthetic are preserved — this is a structural upgrade only, with one enhancement: replacing the SVG silhouette portrait with a 5-image photo carousel.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS with custom theme
- **Language:** TypeScript
- **Deployment:** Vercel (already connected)

## Project Structure

```
lunen/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, grain + vignette overlays
│   ├── page.tsx            # Home page: composes all sections in order
│   └── globals.css         # CSS custom properties, base resets, keyframe animations
├── components/
│   ├── Nav.tsx             # Fixed nav, mix-blend-mode: difference
│   ├── Hero.tsx            # Moon, stars, parallax (client component)
│   ├── Marquee.tsx         # Infinite scroll ticker
│   ├── About.tsx           # Bio text + photo carousel
│   ├── PhotoCarousel.tsx   # 5-image carousel (client component)
│   ├── Quote.tsx           # Manifesto quote
│   ├── MusicCatalogue.tsx  # Released + upcoming tracks
│   ├── TrackRow.tsx        # Single track row, reusable
│   ├── Languages.tsx       # Trilingual showcase
│   ├── StreamingPlatforms.tsx  # Spotify / Apple / YouTube cards
│   └── Footer.tsx          # Brand, links, copyright
├── lib/
│   ├── tracks.ts           # Track data with per-platform links
│   └── platforms.ts        # Streaming platform data + SVG icons
├── public/
│   └── images/artist/      # 5 carousel photos (placeholder until provided)
├── tailwind.config.ts      # Custom colors, fonts, animations
└── next.config.ts
```

## Tailwind Custom Theme

### Colors (from existing CSS variables)

| Token        | Value     | Usage                        |
|-------------|-----------|------------------------------|
| `ink`       | `#0a0a12` | Primary background           |
| `ink-2`     | `#0f0f1c` | Secondary background         |
| `ink-3`     | `#15152a` | Tertiary background          |
| `ivory`     | `#f4ede0` | Primary text                 |
| `ivory-dim` | `#c9c1b2` | Secondary text               |
| `ivory-mute`| `#7a7464` | Muted text                   |
| `gold`      | `#d4a24c` | Accent, labels, borders      |
| `gold-bright`| `#e8b865`| Emphasized accent            |
| `gold-deep` | `#8a6628` | Deep accent                  |
| `rose`      | `#b87a7a` | Subtle warm accent           |
| `line`      | `rgba(244,237,224,.14)` | Borders, dividers |

### Fonts

| Token  | Family              | Usage                    |
|--------|---------------------|--------------------------|
| `serif`| Fraunces            | Headings, titles, marks  |
| `body` | Cormorant Garamond  | Body text, descriptions  |
| `sans` | Inter               | Labels, nav, CTAs        |

### Animations (defined in globals.css, referenced in Tailwind config)

- `moonPulse` — 8s glow pulse on the moon
- `twinkle` — 3s star opacity cycle
- `scrollLine` — 2.5s scroll indicator sweep
- `marqueeScroll` — 35s infinite ticker
- `fadeUp` — 1.6s hero entrance

## Component Details

### Nav (server component)

- Fixed position, `mix-blend-mode: difference`, white text
- Fraunces italic wordmark: **L**UNEN
- Links: About, Music, Listen, Contact — smooth scroll anchors
- Underline hover animation on links
- Responsive: tighter padding and spacing on mobile

### Hero (client component)

Client-side because of scroll-based parallax on the moon.

- Full viewport height, left-aligned content
- **Moon:** CSS radial gradient sphere with `moonPulse` box-shadow animation. On scroll: `translateY(scrollY * 0.25)`, `scale(1 - scrollY * 0.0003)`, opacity fade
- **Stars:** 7 absolutely positioned dots with staggered `twinkle` animation
- **Background:** Layered radial gradients (gold at 78% 38%, rose at 22% 70%) over ink gradient, plus faint scanlines
- **Content:** Eyebrow label → h1 title (with gold italic emphasis) → tagline → CTA buttons
- **Scroll indicator:** Bottom-left with animated gold sweep line
- **Vertical text:** Right side, "EST · 2025 — UNITED ARAB EMIRATES" (hidden on mobile)

### Marquee (server component)

- Duplicated content for seamless infinite scroll (CSS animation only)
- Song titles separated by gold `✦` dots
- Fraunces italic, 42px (28px mobile)
- Borders top and bottom, `ink-2` background

### About (server component with client carousel child)

- Two-column grid (single column on mobile)
- Left: label, heading with gold italic emphasis, three paragraphs of bio text
- Right: PhotoCarousel component

### PhotoCarousel (client component)

- Replaces the SVG silhouette from the draft
- 5 artist photos displayed in the same frame (aspect-ratio 3/4, gold inner border)
- Features:
  - Auto-advance every 5 seconds
  - Manual prev/next arrows (appear on hover)
  - Dot indicators at the bottom
  - Smooth crossfade transition between images
  - Pauses auto-advance on hover
- Uses `next/image` for optimization
- Placeholder gradient images until real photos are provided
- Retains the portrait frame, label ("Lunen / portrait of the artist"), and box-shadow from draft

### Quote (server component)

- Centered section with large decorative open-quote mark (Fraunces, 280px, gold at 12% opacity)
- Quote text: Fraunces italic, responsive sizing
- Gold `<span>` for emphasis
- Attribution line with horizontal rules

### MusicCatalogue (server component)

- Section header: "Eight Released · Two on the Horizon" / "The catalogue"
- Renders tracks from `lib/tracks.ts`
- **Released tracks (01–08):** Full track rows with number, title (gold italic emphasis), genre/description meta, and "Listen →" link
- **Upcoming tracks (09–10):** Separated by gold divider labeled "On the Horizon · Coming Soon", slightly dimmed, "Notify Me →" links
- Subscribe CTA at bottom
- Hover effects: left indent, gold accent line, title color change, arrow slide

### TrackRow (server component)

- Reusable row: track number | title + meta | listen link
- Props: `track` object, `isUpcoming` boolean
- Three-column grid (two-column on mobile, listen link hidden)

### Languages (server component)

- Section heading: "A Language Without Borders"
- Three words: English · Français · Español
- Gold dot separators, hover effect (gold color + upward translate)
- Fraunces italic, responsive sizing

### StreamingPlatforms (server component)

- Three cards: Spotify, Apple Music, YouTube
- Each card: SVG icon, platform name, CTA text
- Hover effects: gold border, upward translate, top-line gold sweep, icon scale
- Links to real artist profiles

### Footer (server component)

- Three-column grid (single column mobile): brand + tagline, Listen links, Studio info
- Fraunces wordmark with gold period
- Copyright with dynamic year (client-rendered `<span>`)
- Contact email: contact@lunenmusic.com

## Data Files

### lib/tracks.ts

```typescript
type Track = {
  number: string;        // "01", "/ 09"
  title: string;         // "Goddess Of My Heart"
  titleEmphasis: string; // "Heart" — the word wrapped in gold <em>
  genre: string;         // "Soul · Devotional"
  description: string;   // "a confession in melody"
  isUpcoming: boolean;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtube?: string;
  };
};
```

### lib/platforms.ts

```typescript
type Platform = {
  name: string;
  href: string;
  cta: string;
  icon: string;  // SVG markup
};
```

## Global Styles (globals.css)

Handles effects that don't map cleanly to Tailwind utilities:

- **Grain overlay:** `body::before` with SVG noise texture, `mix-blend-mode: overlay`, 8% opacity
- **Vignette:** `body::after` with radial gradient, fixed position
- **Keyframe animations:** `moonPulse`, `twinkle`, `scrollLine`, `marqueeScroll`, `fadeUp`
- **Base resets:** `*, html, body` defaults

## Rendering Strategy

- **Server components by default** — Nav, Marquee, About, Quote, MusicCatalogue, TrackRow, Languages, StreamingPlatforms, Footer
- **Client components only where needed:**
  - `Hero.tsx` — scroll event listener for moon parallax
  - `PhotoCarousel.tsx` — state for current slide, auto-advance timer, user interaction
  - Footer year `<span>` — tiny client island for `new Date().getFullYear()`

## Responsive Behavior

Breakpoint at 900px (matching current draft), mapped to Tailwind's `md:` prefix:

- Nav: tighter padding, smaller text
- Hero: reduced padding, smaller moon, hide vertical text
- About: single column, reduced gap
- Music/Stream/Quote/Languages: reduced padding
- Tracks: two-column grid (hide listen link)
- Footer: single column
- Marquee: smaller text

## Assets Needed (from user)

1. **5 artist photos** — any format, optimized via `next/image`
2. **Individual track URLs** — Spotify/Apple Music/YouTube per song (can be added incrementally)
3. **Favicon** — optional, can generate from moon motif

All can be added post-build; placeholders will work in the meantime.
