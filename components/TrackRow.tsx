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
