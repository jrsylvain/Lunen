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
