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
