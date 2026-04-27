const navLinks = [
  { href: "#about", label: "About" },
  { href: "#music", label: "Music" },
  { href: "#listen", label: "Listen" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-14 py-7 mix-blend-difference text-white max-md:px-6 max-md:py-6">
      <div className="font-serif font-light text-[22px] tracking-[.45em] italic">
        <span className="not-italic font-normal">L</span>UNEN
      </div>
      <ul className="flex gap-[42px] list-none max-md:gap-6">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-sans text-[11px] tracking-[.32em] uppercase font-normal relative py-1.5 transition-opacity duration-300 hover:opacity-60 group max-md:text-[10px] max-md:tracking-[.25em]"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-px bg-current transition-all duration-400 group-hover:w-full group-hover:left-0" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
