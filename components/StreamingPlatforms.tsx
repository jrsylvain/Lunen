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
