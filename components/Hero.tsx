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
