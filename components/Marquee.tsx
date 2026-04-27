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
