export default function Footer() {
  return (
    <footer
      id="contact"
      className="pt-[120px] px-14 pb-14 bg-ink-2 border-t border-line relative max-md:pt-20 max-md:px-6 max-md:pb-10"
    >
      <div className="grid grid-cols-[2fr_1fr_1fr] gap-20 max-w-[1500px] mx-auto mb-20 max-md:grid-cols-1 max-md:gap-12">
        {/* Brand */}
        <div>
          <div className="font-serif font-light italic text-[64px] tracking-[-.02em] mb-6 max-md:text-5xl">
            Lunen<span className="not-italic text-gold">.</span>
          </div>
          <p className="font-body italic text-ivory-dim text-lg max-w-[380px] leading-[1.6]">
            New music. Pure love. Eternal sound.
            <br />— Subscribe and let the music find you.
          </p>
        </div>

        {/* Listen column */}
        <div>
          <h4 className="font-sans text-[10px] tracking-[.4em] uppercase text-gold mb-6">
            Listen
          </h4>
          <ul className="list-none">
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi?si=vuRPJ-YsRFe-vRQTahzCxQ"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                Spotify
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://music.apple.com/us/artist/lunen/1821051740"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                Apple Music
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="https://www.youtube.com/@LunenMusic"
                target="_blank"
                rel="noopener"
                className="transition-colors duration-300 hover:text-gold"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        {/* Studio column */}
        <div>
          <h4 className="font-sans text-[10px] tracking-[.4em] uppercase text-gold mb-6">
            Studio
          </h4>
          <ul className="list-none">
            <li className="mb-3 text-[17px] text-ivory-dim">
              United Arab Emirates
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="mailto:contact@lunenmusic.com"
                className="transition-colors duration-300 hover:text-gold"
              >
                Contact / Booking
              </a>
            </li>
            <li className="mb-3 text-[17px] text-ivory-dim">
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold"
              >
                Press Kit
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line pt-10 flex justify-between items-center flex-wrap gap-6 max-w-[1500px] mx-auto">
        <p className="font-sans text-[11px] tracking-[.2em] uppercase text-ivory-mute">
          © {new Date().getFullYear()} Lunen Music — All Rights Reserved
        </p>
        <p className="font-sans text-[11px] tracking-[.2em] uppercase text-ivory-mute">
          Designed in the dark · for the soul
        </p>
      </div>
    </footer>
  );
}
