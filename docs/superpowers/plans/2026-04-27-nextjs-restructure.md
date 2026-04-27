# Lunen Next.js Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the single-file Lunen artist website into a modular Next.js App Router project with Tailwind CSS, preserving the entire visual design and replacing the portrait silhouette with a 5-image photo carousel.

**Architecture:** Next.js App Router with server components by default, client components only for Hero (scroll parallax) and PhotoCarousel (state/timers). Tailwind CSS with a custom theme mapping the existing color palette, fonts, and animations. Track/platform data extracted into typed data files.

**Tech Stack:** Next.js (App Router), Tailwind CSS, TypeScript, Vercel deployment

**Source reference:** The original HTML is at `index.html` in the project root. All visual styles, markup, and animations should match that file exactly unless noted otherwise.

---

## Task 1: Scaffold Next.js + Tailwind project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `.gitignore`
- Remove: `index.html` (after migration is complete — keep for reference during build)

- [ ] **Step 1: Create Next.js project with Tailwind**

Run from the project root `/Users/richardsylvainjoseph/_Works/_Applications/Lunen`:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm --yes
```

This scaffolds into the current directory. If prompted about existing files, allow overwrite — we only have `index.html` and `docs/`.

- [ ] **Step 2: Verify scaffold works**

```bash
npm run dev
```

Open `http://localhost:3000` — confirm the default Next.js page loads. Stop the server with Ctrl+C.

- [ ] **Step 3: Configure Tailwind theme**

Replace the contents of `tailwind.config.ts` with:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a0a12",
          2: "#0f0f1c",
          3: "#15152a",
        },
        ivory: {
          DEFAULT: "#f4ede0",
          dim: "#c9c1b2",
          mute: "#7a7464",
        },
        gold: {
          DEFAULT: "#d4a24c",
          bright: "#e8b865",
          deep: "#8a6628",
        },
        rose: "#b87a7a",
        line: "rgba(244,237,224,.14)",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "moon-pulse": "moonPulse 8s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        "scroll-line": "scrollLine 2.5s ease-in-out infinite",
        marquee: "marqueeScroll 35s linear infinite",
        "fade-up": "fadeUp 1.6s cubic-bezier(.2,.7,.2,1) both",
      },
      keyframes: {
        moonPulse: {
          "0%, 100%": {
            boxShadow:
              "0 0 80px rgba(212,162,76,.4), 0 0 160px rgba(212,162,76,.25), inset -30px -30px 80px rgba(0,0,0,.5)",
          },
          "50%": {
            boxShadow:
              "0 0 100px rgba(212,162,76,.55), 0 0 200px rgba(212,162,76,.3), inset -30px -30px 80px rgba(0,0,0,.5)",
          },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.9" },
        },
        scrollLine: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        marqueeScroll: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Write globals.css**

Replace `app/globals.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: #0a0a12;
  color: #f4ede0;
  font-weight: 300;
  font-size: 18px;
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Grain overlay */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1000;
  opacity: 0.08;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
}

/* Vignette */
body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  background: radial-gradient(
    ellipse at center,
    transparent 40%,
    rgba(0, 0, 0, 0.55) 100%
  );
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}
```

- [ ] **Step 5: Write root layout with fonts and metadata**

Replace `app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Fraunces, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["200", "300", "400", "500"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "LUNEN — Music for the soul that has loved deeply",
  description:
    "Lunen — emotional soul music & romantic ballads. Trilingual artistry from the United Arab Emirates. Where poetry becomes melody.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${cormorant.variable} ${inter.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
```

- [ ] **Step 6: Write minimal page.tsx placeholder**

Replace `app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main>
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="font-serif text-6xl italic text-ivory">
          L<span className="not-italic font-normal">UNEN</span>
        </h1>
      </div>
    </main>
  );
}
```

- [ ] **Step 7: Verify Tailwind theme works**

```bash
npm run dev
```

Open `http://localhost:3000`. Confirm: dark background (#0a0a12), ivory "LUNEN" text in Fraunces font, grain overlay visible. Stop the server.

- [ ] **Step 8: Update .gitignore**

Ensure `.gitignore` includes:

```
.superpowers/
```

Add it if not present (the Next.js scaffold already covers `node_modules`, `.next`, etc.).

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js + Tailwind with Lunen theme"
```

---

## Task 2: Data files — tracks and platforms

**Files:**
- Create: `lib/tracks.ts`
- Create: `lib/platforms.ts`

- [ ] **Step 1: Create lib directory and tracks data**

Create `lib/tracks.ts`:

```typescript
export type Track = {
  number: string;
  title: string;
  titleEmphasis: string;
  genre: string;
  description: string;
  isUpcoming: boolean;
  listenLabel?: string;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtube?: string;
  };
};

export const tracks: Track[] = [
  {
    number: "01",
    title: "Goddess Of My Heart",
    titleEmphasis: "Heart",
    genre: "Soul · Devotional",
    description: "a confession in melody",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "02",
    title: "Victorious Love",
    titleEmphasis: "Victorious",
    genre: "Romantic Ballad",
    description: "love that conquers",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "03",
    title: "Perfectly Imperfect",
    titleEmphasis: "Imperfect",
    genre: "Soul · Ballad",
    description: "the courage to love imperfectly",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "04",
    title: "Toujours Avec Toi",
    titleEmphasis: "Toi",
    genre: "Romantic Ballad · Français",
    description: "une promesse intemporelle",
    isUpcoming: false,
    listenLabel: "Écouter",
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "05",
    title: "Always With You",
    titleEmphasis: "You",
    genre: "Romantic Ballad · English",
    description: "a timeless promise",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "06",
    title: "Through Your Eyes",
    titleEmphasis: "Eyes",
    genre: "Soul · Intimate",
    description: "seeing love as it sees you",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "07",
    title: "Under Your Spell",
    titleEmphasis: "Spell",
    genre: "Soul · Romantic",
    description: "surrender, suspended in melody",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "08",
    title: "Come What May",
    titleEmphasis: "May",
    genre: "Romantic Ballad",
    description: "a vow against the unknown",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "/ 09",
    title: "Strangers In Sync",
    titleEmphasis: "Sync",
    genre: "Upcoming Release",
    description: "when two souls find the same rhythm",
    isUpcoming: true,
    listenLabel: "Notify Me",
    links: {
      youtube: "https://www.youtube.com/@LunenMusic",
    },
  },
  {
    number: "/ 10",
    title: "Fleeting Moment",
    titleEmphasis: "Moment",
    genre: "Upcoming Release",
    description: "the eternity hidden inside an instant",
    isUpcoming: true,
    listenLabel: "Notify Me",
    links: {
      youtube: "https://www.youtube.com/@LunenMusic",
    },
  },
];
```

- [ ] **Step 2: Create platforms data**

Create `lib/platforms.ts`:

```typescript
export type Platform = {
  name: string;
  href: string;
  cta: string;
  icon: string;
};

export const platforms: Platform[] = [
  {
    name: "Spotify",
    href: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi?si=vuRPJ-YsRFe-vRQTahzCxQ",
    cta: "Open Player →",
    icon: `<path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>`,
  },
  {
    name: "Apple Music",
    href: "https://music.apple.com/us/artist/lunen/1821051740",
    cta: "Open Player →",
    icon: `<path d="M23.997 6.124c0-.738-.065-1.47-.24-2.19-.317-1.31-1.062-2.31-2.18-3.043C21.003.517 20.373.285 19.7.164c-.517-.093-1.038-.135-1.564-.15-.04-.003-.083-.01-.124-.013H5.988c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208c-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.227.555.05 1.11.064 1.667.064h11.46c.525 0 1.048-.034 1.57-.10.823-.106 1.597-.35 2.296-.81 1.176-.776 1.984-1.85 2.41-3.213.156-.5.235-1.013.276-1.532.09-1.08.07-2.165.07-3.247V6.124zM12 17.625c-1.276 0-2.31-1.034-2.31-2.31 0-1.276 1.034-2.31 2.31-2.31 1.276 0 2.31 1.034 2.31 2.31 0 1.276-1.034 2.31-2.31 2.31zm5.36-9.97v8.273c0 1.61-1.302 2.91-2.913 2.91-1.61 0-2.913-1.3-2.913-2.91 0-1.61 1.303-2.913 2.913-2.913.42 0 .824.09 1.19.255V8.683l-7.072 1.61v6.46c0 1.611-1.305 2.916-2.916 2.916S2.733 18.364 2.733 16.753c0-1.61 1.305-2.913 2.916-2.913.42 0 .824.09 1.19.255V8.205c0-.413.282-.77.683-.866l8.96-2.04c.51-.116 1.014.27 1.014.793.006.027.006.05.006.078z"/>`,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@LunenMusic",
    cta: "Watch & Subscribe →",
    icon: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
  },
];
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add lib/tracks.ts lib/platforms.ts
git commit -m "feat: add track and platform data files"
```

---

## Task 3: Nav component

**Files:**
- Create: `components/Nav.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Nav component**

Create `components/Nav.tsx`:

```tsx
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#music", label: "Music" },
  { href: "#listen", label: "Listen" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-14 py-7 mix-blend-difference text-white max-md:px-6 max-md:py-6">
      <div className="font-serif font-light text-[22px] tracking-[.45em] italic">
        <span className="not-italic font-normal">L</span>UNEN
      </div>
      <ul className="flex gap-[42px] list-none max-md:gap-6">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-sans text-[11px] tracking-[.32em] uppercase font-normal relative py-1.5 transition-opacity duration-300 hover:opacity-60 group max-md:text-[10px] max-md:tracking-[.25em]"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-px bg-current transition-all duration-400 group-hover:w-full group-hover:left-0" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 2: Add Nav to page.tsx**

Replace `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <main>
      <Nav />
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="font-serif text-6xl italic text-ivory">
          L<span className="not-italic font-normal">UNEN</span>
        </h1>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Verify nav renders**

```bash
npm run dev
```

Confirm fixed nav at top with "LUNEN" wordmark and four links. Hover links to see underline animation. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Nav.tsx app/page.tsx
git commit -m "feat: add Nav component"
```

---

## Task 4: Hero component

**Files:**
- Create: `components/Hero.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Hero component**

Create `components/Hero.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";

const starPositions = [
  { top: "20%", left: "12%", delay: "0s", size: 2 },
  { top: "15%", left: "30%", delay: "0.5s", size: 2 },
  { top: "25%", left: "55%", delay: "1.2s", size: 2 },
  { top: "60%", left: "15%", delay: "0.8s", size: 1 },
  { top: "75%", left: "48%", delay: "2s", size: 2 },
  { top: "35%", left: "8%", delay: "1.5s", size: 3 },
  { top: "80%", left: "80%", delay: "0.3s", size: 2 },
  { top: "12%", left: "70%", delay: "1.8s", size: 2 },
];

export default function Hero() {
  const moonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (moonRef.current && y < window.innerHeight) {
        moonRef.current.style.transform = `translateY(${y * 0.25}px) scale(${1 - y * 0.0003})`;
        moonRef.current.style.opacity = String(Math.max(0, 1 - y / 600));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-14 overflow-hidden max-md:px-6 max-md:pt-[120px] max-md:pb-20">
      {/* Atmospheric backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(212,162,76,.18)_0%,transparent_45%),radial-gradient(circle_at_22%_70%,rgba(184,122,122,.10)_0%,transparent_50%),linear-gradient(180deg,#0a0a12_0%,#0f0f1c_60%,#08080f_100%)]">
        {/* Scanlines */}
        <div className="absolute inset-0 [background:repeating-linear-gradient(0deg,transparent_0,transparent_3px,rgba(244,237,224,.012)_3px,rgba(244,237,224,.012)_4px)]" />
        {/* Stars */}
        {starPositions.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-ivory opacity-60 animate-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <div
        ref={moonRef}
        className="absolute right-[10%] top-[18%] w-[340px] h-[340px] rounded-full animate-moon-pulse max-md:w-[200px] max-md:h-[200px] max-md:top-[8%] max-md:right-[5%]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #f8e9c4 0%, #d4a24c 35%, #8a6628 70%, #2a1a08 100%)",
          boxShadow:
            "0 0 80px rgba(212,162,76,.4), 0 0 160px rgba(212,162,76,.25), inset -30px -30px 80px rgba(0,0,0,.5)",
        }}
      >
        {/* Crescent shadow */}
        <div className="absolute inset-[-2px] rounded-full bg-[linear-gradient(135deg,transparent_60%,rgba(10,10,18,.95)_90%)]" />
      </div>

      {/* Content */}
      <div className="relative z-[2] max-w-[780px] animate-fade-up">
        <div className="font-sans text-[11px] tracking-[.5em] uppercase text-gold mb-[34px] flex items-center gap-[18px]">
          <span className="w-12 h-px bg-gold inline-block" />
          An Artist · Trilingual · Eternal Sound
        </div>

        <h1 className="font-serif font-light text-[clamp(64px,11vw,168px)] leading-[.92] tracking-[-.04em] text-ivory mb-10">
          Music for the<br />
          soul that has<br />
          <em className="italic font-[200] text-gold-bright">loved deeply.</em>
        </h1>

        <p className="font-body italic font-light text-[clamp(20px,2.2vw,28px)] text-ivory-dim max-w-[560px] leading-[1.5] mb-14">
          Lunen doesn&apos;t make music. He makes feelings you can hear — somewhere
          between a whisper and a confession, where poetry becomes melody, and
          melody becomes memory.
        </p>

        <div className="flex gap-6 items-center flex-wrap">
          <a
            href="#listen"
            className="font-sans text-[11px] tracking-[.32em] uppercase px-9 py-[18px] border border-gold text-gold cursor-pointer bg-transparent relative overflow-hidden transition-all duration-400 group hover:text-ink"
          >
            <span className="absolute inset-0 bg-gold translate-y-[101%] transition-transform duration-400 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-y-0 -z-10" />
            Listen Now
          </a>
          <a
            href="#music"
            className="font-body italic text-lg text-ivory-dim border-b border-line pb-1 transition-all duration-300 hover:text-gold hover:border-gold"
          >
            Explore the catalogue ↓
          </a>
        </div>
      </div>

      {/* Vertical text */}
      <div className="absolute right-9 top-1/2 -translate-y-1/2 rotate-90 origin-[right_center] font-sans text-[10px] tracking-[.5em] uppercase text-ivory-mute z-[3] max-md:hidden">
        EST · 2025 — UNITED ARAB EMIRATES
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-9 left-14 font-sans text-[10px] tracking-[.4em] uppercase text-ivory-mute flex items-center gap-3.5 z-[3] max-md:left-6 max-md:bottom-6">
        <span>Scroll</span>
        <div className="w-[60px] h-px bg-[linear-gradient(90deg,var(--tw-gradient-stops))] from-ivory-mute to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gold -translate-x-full animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Hero to page.tsx**

Replace `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
    </main>
  );
}
```

- [ ] **Step 3: Verify hero renders**

```bash
npm run dev
```

Confirm: full-viewport hero with moon, stars, title, tagline, CTA buttons. Scroll to see moon parallax. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: add Hero component with moon parallax"
```

---

## Task 5: Marquee component

**Files:**
- Create: `components/Marquee.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Marquee component**

Create `components/Marquee.tsx`:

```tsx
const titles = [
  "Goddess Of My Heart",
  "Victorious Love",
  "Perfectly Imperfect",
  "Toujours Avec Toi",
  "Always With You",
  "Through Your Eyes",
  "Under Your Spell",
  "Come What May",
  "Strangers In Sync",
  "Fleeting Moment",
];

function MarqueeContent() {
  return (
    <>
      {titles.map((title, i) => (
        <span key={i}>
          <span className="font-serif italic font-light text-[42px] text-ivory mx-9 max-md:text-[28px] max-md:mx-5">
            {title}
          </span>
          <span className="text-gold font-serif text-[42px] mx-0 max-md:text-[28px]">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div
      className="border-t border-b border-line py-8 overflow-hidden whitespace-nowrap bg-ink-2"
      aria-hidden="true"
    >
      <div className="inline-block animate-marquee">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Add Marquee to page.tsx**

Update `app/page.tsx` to add `<Marquee />` after `<Hero />`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
    </main>
  );
}
```

- [ ] **Step 3: Verify marquee scrolls**

```bash
npm run dev
```

Confirm: infinite scrolling ticker of song titles with gold star separators. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Marquee.tsx app/page.tsx
git commit -m "feat: add Marquee component"
```

---

## Task 6: About + PhotoCarousel components

**Files:**
- Create: `components/About.tsx`
- Create: `components/PhotoCarousel.tsx`
- Create: `public/images/artist/.gitkeep`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create placeholder directory for artist photos**

```bash
mkdir -p public/images/artist
touch public/images/artist/.gitkeep
```

- [ ] **Step 2: Create PhotoCarousel component**

Create `components/PhotoCarousel.tsx`:

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";

const placeholderGradients = [
  "linear-gradient(160deg, #1a1a2e 0%, #0a0a12 100%)",
  "linear-gradient(160deg, #1a152e 0%, #0a0a12 100%)",
  "linear-gradient(160deg, #2e1a1a 0%, #0a0a12 100%)",
  "linear-gradient(160deg, #1a2e1e 0%, #0a0a12 100%)",
  "linear-gradient(160deg, #2e2a1a 0%, #0a0a12 100%)",
];

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = placeholderGradients.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <div
      className="relative aspect-[3/4] border border-line overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,.4)] group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Images / placeholders */}
      {placeholderGradients.map((gradient, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            background: gradient,
            opacity: i === current ? 1 : 0,
          }}
        >
          {/* Gold light effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,162,76,.25)_0%,transparent_60%),radial-gradient(circle_at_70%_80%,rgba(184,122,122,.15)_0%,transparent_50%)]" />
        </div>
      ))}

      {/* Inner frame */}
      <div className="absolute top-6 left-6 right-6 bottom-6 border border-gold/30 pointer-events-none z-10" />

      {/* Prev/Next arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-ivory/60 hover:text-gold transition-all duration-300 opacity-0 group-hover:opacity-100 text-2xl font-serif"
        aria-label="Previous photo"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-ivory/60 hover:text-gold transition-all duration-300 opacity-0 group-hover:opacity-100 text-2xl font-serif"
        aria-label="Next photo"
      >
        ›
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {placeholderGradients.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-gold w-4" : "bg-ivory/30 hover:bg-ivory/50"
            }`}
            aria-label={`Photo ${i + 1}`}
          />
        ))}
      </div>

      {/* Label */}
      <div className="absolute bottom-8 left-9 z-20">
        <div className="font-sans text-[10px] tracking-[.4em] uppercase text-gold">
          Lunen
        </div>
        <div className="font-body italic text-sm tracking-[.05em] text-ivory-dim mt-1.5">
          portrait of the artist
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create About component**

Create `components/About.tsx`:

```tsx
import PhotoCarousel from "./PhotoCarousel";

export default function About() {
  return (
    <section
      id="about"
      className="py-40 px-14 relative grid grid-cols-2 gap-[120px] items-center max-w-[1500px] mx-auto max-md:px-6 max-md:py-[100px] max-md:grid-cols-1 max-md:gap-[60px]"
    >
      <div>
        <div className="font-sans text-[11px] tracking-[.5em] uppercase text-gold mb-8 flex items-center gap-4">
          <span className="w-8 h-px bg-gold inline-block" />
          The Artist
        </div>

        <h2 className="font-serif font-light text-[clamp(40px,5vw,72px)] leading-[1.05] tracking-[-.02em] mb-12">
          Where poetry becomes{" "}
          <em className="italic text-gold-bright font-[200]">melody</em>, and
          melody becomes memory.
        </h2>

        <p className="text-xl leading-[1.7] text-ivory-dim font-light mb-6">
          In a world saturated with sound, Lunen strips music back to its
          quintessence:{" "}
          <strong className="text-ivory font-normal italic">
            a melody that moves you, and lyrics that speak to your soul.
          </strong>
        </p>

        <p className="text-xl leading-[1.7] text-ivory-dim font-light mb-6">
          No filters on emotion. No compromise on meaning. Every song is fire,
          scars, melancholy, and hope — woven between soul music and the aching
          depth of emotional ballad.
        </p>

        <p className="text-xl leading-[1.7] text-ivory-dim font-light">
          His trilingual artistry — sung between English, French and beyond —
          echoes the universality of love itself: a language without borders.
          Each track is a love song built to last. Not a moment.{" "}
          <strong className="text-ivory font-normal italic">An eternity.</strong>
        </p>
      </div>

      <PhotoCarousel />
    </section>
  );
}
```

- [ ] **Step 4: Add About to page.tsx**

Update `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
    </main>
  );
}
```

- [ ] **Step 5: Verify About section and carousel**

```bash
npm run dev
```

Confirm: two-column About section with bio text on left, photo carousel on right. Test carousel: auto-advance, hover to pause, click arrows, click dots. Stop the server.

- [ ] **Step 6: Commit**

```bash
git add components/About.tsx components/PhotoCarousel.tsx public/images/artist/.gitkeep app/page.tsx
git commit -m "feat: add About section with photo carousel"
```

---

## Task 7: Quote component

**Files:**
- Create: `components/Quote.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Quote component**

Create `components/Quote.tsx`:

```tsx
export default function Quote() {
  return (
    <section className="py-[200px] px-14 text-center relative max-md:py-[100px] max-md:px-6">
      {/* Decorative quote mark */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 font-serif text-[280px] leading-[.5] text-gold opacity-[.12] italic select-none pointer-events-none"
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <p className="font-serif italic font-light text-[clamp(32px,4.5vw,64px)] leading-[1.25] tracking-[-.01em] max-w-[1100px] mx-auto mb-12 relative z-[2]">
        A love song built to last.{" "}
        <span className="text-gold-bright">Not a moment.</span> An eternity.
      </p>

      <div className="font-sans text-[10px] tracking-[.5em] uppercase text-ivory-mute flex items-center justify-center gap-4">
        <span className="w-12 h-px bg-ivory-mute inline-block" />
        The Lunen Manifesto
        <span className="w-12 h-px bg-ivory-mute inline-block" />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Quote to page.tsx**

Update `app/page.tsx` — add `import Quote from "@/components/Quote"` and `<Quote />` after `<About />`.

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
    </main>
  );
}
```

- [ ] **Step 3: Verify quote section**

```bash
npm run dev
```

Confirm: centered quote with large decorative open-quote mark and attribution line. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Quote.tsx app/page.tsx
git commit -m "feat: add Quote component"
```

---

## Task 8: MusicCatalogue + TrackRow components

**Files:**
- Create: `components/TrackRow.tsx`
- Create: `components/MusicCatalogue.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create TrackRow component**

Create `components/TrackRow.tsx`:

```tsx
import { Track } from "@/lib/tracks";

export default function TrackRow({
  track,
  isUpcoming,
}: {
  track: Track;
  isUpcoming: boolean;
}) {
  const href =
    track.links.spotify || track.links.appleMusic || track.links.youtube || "#";
  const label = track.listenLabel || "Listen";

  // Split title around the emphasis word
  const emphasisIndex = track.title.indexOf(track.titleEmphasis);
  const beforeEmphasis = track.title.slice(0, emphasisIndex);
  const afterEmphasis = track.title.slice(
    emphasisIndex + track.titleEmphasis.length
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`grid grid-cols-[60px_1fr_auto] gap-12 items-center py-9 border-b border-line cursor-pointer relative transition-all duration-400 group hover:pl-6 max-md:grid-cols-[40px_1fr] max-md:gap-5 ${
        isUpcoming ? "opacity-[.78] hover:opacity-100" : ""
      }`}
    >
      {/* Gold accent line on hover */}
      <span className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-0 h-px bg-gold transition-[width] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-4" />

      <div
        className={`font-serif font-[200] italic ${
          isUpcoming
            ? "text-gold-deep text-2xl tracking-[.05em]"
            : "text-ivory-mute text-[32px]"
        }`}
      >
        {track.number}
      </div>

      <div>
        <div
          className={`font-serif font-light text-[36px] tracking-[-.01em] transition-colors duration-400 group-hover:text-gold-bright max-md:text-2xl ${
            isUpcoming ? "italic font-[200]" : ""
          }`}
        >
          {beforeEmphasis}
          <em className="italic text-gold">{track.titleEmphasis}</em>
          {afterEmphasis}
        </div>
        <span className="block font-body italic text-[15px] text-ivory-mute mt-1.5 tracking-[.05em]">
          {track.genre} — {track.description}
        </span>
      </div>

      <div className="font-sans text-[10px] tracking-[.3em] uppercase text-ivory-dim flex items-center gap-2.5 transition-colors duration-300 group-hover:text-gold max-md:hidden">
        {label}{" "}
        <span className="inline-block transition-transform duration-400 group-hover:translate-x-1.5">
          →
        </span>
      </div>
    </a>
  );
}
```

- [ ] **Step 2: Create MusicCatalogue component**

Create `components/MusicCatalogue.tsx`:

```tsx
import { tracks } from "@/lib/tracks";
import TrackRow from "./TrackRow";

export default function MusicCatalogue() {
  const released = tracks.filter((t) => !t.isUpcoming);
  const upcoming = tracks.filter((t) => t.isUpcoming);

  return (
    <section
      id="music"
      className="py-40 px-14 bg-ink-2 border-t border-b border-line relative max-md:py-[100px] max-md:px-6"
    >
      {/* Section header */}
      <div className="text-center mb-24">
        <div className="font-sans text-[11px] tracking-[.5em] uppercase text-gold mb-6">
          Eight Released · Two on the Horizon
        </div>
        <h2 className="font-serif font-light text-[clamp(48px,6vw,84px)] leading-none tracking-[-.02em]">
          The <em className="italic text-gold-bright font-[200]">catalogue</em>
        </h2>
      </div>

      {/* Released tracks */}
      <div className="max-w-[1000px] mx-auto">
        {released.map((track) => (
          <TrackRow key={track.number} track={track} isUpcoming={false} />
        ))}
      </div>

      {/* Upcoming section */}
      <div className="max-w-[1000px] mx-auto mt-24">
        <div className="flex items-center gap-6 mb-6">
          <span className="flex-1 h-px bg-[linear-gradient(90deg,transparent,#d4a24c,transparent)] opacity-50" />
          <span className="font-sans text-[11px] tracking-[.5em] uppercase text-gold whitespace-nowrap">
            On the Horizon · Coming Soon
          </span>
          <span className="flex-1 h-px bg-[linear-gradient(90deg,transparent,#d4a24c,transparent)] opacity-50" />
        </div>

        {upcoming.map((track) => (
          <TrackRow key={track.number} track={track} isUpcoming={true} />
        ))}

        <p className="text-center mt-12 font-body italic text-lg text-ivory-mute tracking-[.02em]">
          Subscribe on YouTube to be the first to hear them.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add MusicCatalogue to page.tsx**

Update `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";
import MusicCatalogue from "@/components/MusicCatalogue";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
      <MusicCatalogue />
    </main>
  );
}
```

- [ ] **Step 4: Verify music catalogue**

```bash
npm run dev
```

Confirm: 8 released tracks with hover effects (indent, gold line, title color), upcoming section with divider, 2 upcoming tracks. Stop the server.

- [ ] **Step 5: Commit**

```bash
git add components/TrackRow.tsx components/MusicCatalogue.tsx app/page.tsx
git commit -m "feat: add MusicCatalogue and TrackRow components"
```

---

## Task 9: Languages component

**Files:**
- Create: `components/Languages.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Languages component**

Create `components/Languages.tsx`:

```tsx
const languages = ["English", "Français", "Español"];

export default function Languages() {
  return (
    <section className="py-[140px] px-14 bg-[linear-gradient(180deg,#0a0a12_0%,#15152a_100%)] border-t border-line text-center relative overflow-hidden max-md:py-[100px] max-md:px-6">
      <h3 className="font-sans text-[11px] tracking-[.5em] uppercase text-gold mb-12">
        A Language Without Borders
      </h3>
      <div className="flex justify-center items-center flex-wrap gap-0">
        {languages.map((lang, i) => (
          <span
            key={lang}
            className="font-serif font-[200] italic text-[clamp(48px,8vw,104px)] tracking-[-.02em] px-8 relative transition-all duration-500 hover:text-gold-bright hover:-translate-y-1.5"
          >
            {lang}
            {i < languages.length - 1 && (
              <span className="absolute -right-2 top-1/2 -translate-y-[58%] text-gold not-italic font-light">
                ·
              </span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Languages to page.tsx**

Update `app/page.tsx` — add import and `<Languages />` after `<MusicCatalogue />`.

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";
import MusicCatalogue from "@/components/MusicCatalogue";
import Languages from "@/components/Languages";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
      <MusicCatalogue />
      <Languages />
    </main>
  );
}
```

- [ ] **Step 3: Verify languages section**

```bash
npm run dev
```

Confirm: three language names with gold dot separators, hover effects. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Languages.tsx app/page.tsx
git commit -m "feat: add Languages component"
```

---

## Task 10: StreamingPlatforms component

**Files:**
- Create: `components/StreamingPlatforms.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create StreamingPlatforms component**

Create `components/StreamingPlatforms.tsx`:

```tsx
import { platforms } from "@/lib/platforms";

export default function StreamingPlatforms() {
  return (
    <section id="listen" className="py-40 px-14 text-center max-md:py-[100px] max-md:px-6">
      <div className="text-center mb-20">
        <div className="font-sans text-[11px] tracking-[.5em] uppercase text-gold mb-6">
          Where to listen
        </div>
        <h2 className="font-serif font-light text-[clamp(48px,6vw,84px)] leading-none tracking-[-.02em]">
          Find Lunen{" "}
          <em className="italic text-gold-bright font-[200]">everywhere</em>
        </h2>
      </div>

      <div className="flex justify-center gap-6 flex-wrap max-w-[1100px] mx-auto">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            target="_blank"
            rel="noopener"
            className="flex-1 min-w-[280px] max-w-[340px] p-14 px-8 border border-line bg-ink-2 transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] relative overflow-hidden cursor-pointer group hover:bg-ink-3 hover:border-gold hover:-translate-y-1.5"
          >
            {/* Gold sweep line */}
            <span className="absolute top-0 left-0 w-full h-px bg-[linear-gradient(90deg,transparent,#d4a24c,transparent)] -translate-x-full transition-transform duration-[800ms] group-hover:translate-x-full" />

            <svg
              className="w-12 h-12 mx-auto mb-7 text-gold transition-transform duration-500 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
              dangerouslySetInnerHTML={{ __html: platform.icon }}
            />
            <div className="font-serif font-normal text-2xl mb-2 tracking-[-.01em]">
              {platform.name}
            </div>
            <div className="font-sans text-[10px] tracking-[.4em] uppercase text-ivory-mute mt-4 transition-colors duration-300 group-hover:text-gold">
              {platform.cta}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add StreamingPlatforms to page.tsx**

Update `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";
import MusicCatalogue from "@/components/MusicCatalogue";
import Languages from "@/components/Languages";
import StreamingPlatforms from "@/components/StreamingPlatforms";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
      <MusicCatalogue />
      <Languages />
      <StreamingPlatforms />
    </main>
  );
}
```

- [ ] **Step 3: Verify streaming platforms**

```bash
npm run dev
```

Confirm: three platform cards with SVG icons, hover effects (gold border, upward shift, gold sweep line). Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/StreamingPlatforms.tsx app/page.tsx
git commit -m "feat: add StreamingPlatforms component"
```

---

## Task 11: Footer component

**Files:**
- Create: `components/Footer.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create Footer component**

Create `components/Footer.tsx`:

```tsx
export default function Footer() {
  return (
    <footer
      id="contact"
      className="pt-[120px] px-14 pb-14 bg-ink-2 border-t border-line relative max-md:pt-20 max-md:px-6 max-md:pb-10"
    >
      <div className="grid grid-cols-[2fr_1fr_1fr] gap-20 max-w-[1500px] mx-auto mb-20 max-md:grid-cols-1 max-md:gap-12">
        {/* Brand */}
        <div>
          <div className="font-serif font-light italic text-[64px] tracking-[-.02em] mb-6 max-md:text-5xl">
            Lunen<span className="not-italic text-gold">.</span>
          </div>
          <p className="font-body italic text-ivory-dim text-lg max-w-[380px] leading-[1.6]">
            New music. Pure love. Eternal sound.
            <br />— Subscribe and let the music find you.
          </p>
        </div>

        {/* Listen column */}
        <div>
          <h4 className="font-sans text-[10px] tracking-[.4em] uppercase text-gold mb-6">
            Listen
          </h4>
          <ul className="list-none">
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi?si=vuRPJ-YsRFe-vRQTahzCxQ"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                Spotify
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://music.apple.com/us/artist/lunen/1821051740"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                Apple Music
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://www.youtube.com/@LunenMusic"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        {/* Studio column */}
        <div>
          <h4 className="font-sans text-[10px] tracking-[.4em] uppercase text-gold mb-6">
            Studio
          </h4>
          <ul className="list-none">
            <li className="mb-3 text-[17px] text-ivory-dim">
              United Arab Emirates
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="mailto:contact@lunenmusic.com"
                className="transition-colors duration-300 hover:text-gold"
              >
                Contact / Booking
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold"
              >
                Press Kit
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line pt-10 flex justify-between items-center flex-wrap gap-6 max-w-[1500px] mx-auto">
        <p className="font-sans text-[11px] tracking-[.2em] uppercase text-ivory-mute">
          © {new Date().getFullYear()} Lunen Music — All Rights Reserved
        </p>
        <p className="font-sans text-[11px] tracking-[.2em] uppercase text-ivory-mute">
          Designed in the dark · for the soul
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Finalize page.tsx with all components**

Update `app/page.tsx`:

```tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";
import MusicCatalogue from "@/components/MusicCatalogue";
import Languages from "@/components/Languages";
import StreamingPlatforms from "@/components/StreamingPlatforms";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
      <MusicCatalogue />
      <Languages />
      <StreamingPlatforms />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 3: Verify complete page**

```bash
npm run dev
```

Scroll through the entire page and confirm all sections render correctly, matching the original `index.html` design. Check:
- Nav stays fixed with blend mode
- Hero moon parallax works
- Marquee scrolls infinitely
- About section has photo carousel
- Quote section has decorative mark
- Music catalogue lists all 10 tracks with upcoming divider
- Languages hover effect works
- Streaming platform cards have hover effects
- Footer renders with all links and copyright

Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Footer.tsx app/page.tsx
git commit -m "feat: add Footer component — complete all sections"
```

---

## Task 12: Build verification and cleanup

**Files:**
- Modify: `.gitignore`

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: build completes with no errors. Note any warnings.

- [ ] **Step 2: Test production build locally**

```bash
npm run start
```

Open `http://localhost:3000`. Scroll through the full page. Verify all animations, hover effects, and the photo carousel work. Stop the server.

- [ ] **Step 3: Fix any build issues**

If the build failed, fix TypeScript or ESLint errors. Common issues:
- Unescaped `'` in JSX — use `&apos;`
- Missing `key` props on mapped elements
- Unused imports

- [ ] **Step 4: Verify .gitignore covers everything**

Ensure `.gitignore` includes `.superpowers/`. Verify `node_modules/`, `.next/` are already covered by the Next.js scaffold.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: verify production build, cleanup"
```

---

## Summary

| Task | Component | Type | Commits |
|------|-----------|------|---------|
| 1 | Project scaffold | Setup | 1 |
| 2 | Data files | Data | 1 |
| 3 | Nav | Server | 1 |
| 4 | Hero | Client | 1 |
| 5 | Marquee | Server | 1 |
| 6 | About + PhotoCarousel | Server + Client | 1 |
| 7 | Quote | Server | 1 |
| 8 | MusicCatalogue + TrackRow | Server | 1 |
| 9 | Languages | Server | 1 |
| 10 | StreamingPlatforms | Server | 1 |
| 11 | Footer | Server | 1 |
| 12 | Build verification | Cleanup | 1 |

**Total: 12 tasks, ~12 commits**
