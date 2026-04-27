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
