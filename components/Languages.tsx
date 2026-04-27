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
