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
