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
