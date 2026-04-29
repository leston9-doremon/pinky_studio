import { useState } from "react";
import logoUrl from "../../image ps.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = ["Home", "About", "Portfolio", "Portraits", "Blog"];

  return (
    <nav className="sticky top-0 z-50 border-b border-accent/35 bg-[#080808]/95 px-4 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] backdrop-blur md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a href="#" className="group flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-accent bg-[#111111] shadow-[4px_5px_0_rgba(255,214,0,0.18)] transition group-hover:-rotate-6">
            <img
              src={logoUrl}
              alt="Pinky Studio logo"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-left">
            <span className="block whitespace-nowrap font-script text-3xl leading-none text-white">
              Pinky Studio
            </span>
            <span className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              Photography
            </span>
          </span>
        </a>

        <div className="hidden flex-wrap items-center justify-center gap-x-2 gap-y-2 rounded-full border border-accent/30 bg-white/[0.06] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 shadow-sm md:flex md:text-xs">
          {links.map((item) => (
            <a
              key={item}
              href="#"
              className="group relative rounded-full px-3 py-2 transition hover:bg-accent/15 hover:text-accent"
            >
              {item}
              <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-accent transition-all group-hover:w-6"></span>
            </a>
          ))}
        </div>

        <a
          href="#"
          className="hidden -rotate-1 border border-accent/50 bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-black shadow-[4px_5px_0_rgba(255,214,0,0.18)] transition hover:rotate-0 hover:bg-gold md:block"
        >
          Contact
        </a>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid h-12 w-12 place-items-center rounded-full border border-accent/50 bg-white/[0.06] shadow-[4px_5px_0_rgba(255,214,0,0.14)] transition hover:bg-accent/15 md:hidden"
        >
          {isMenuOpen ? (
            <span className="relative h-5 w-5">
              <span className="absolute left-1/2 top-1/2 h-[2px] w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white"></span>
              <span className="absolute left-1/2 top-1/2 h-[2px] w-6 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-white"></span>
            </span>
          ) : (
            <span className="grid gap-1.5">
              <span className="h-[2px] w-6 bg-white"></span>
              <span className="h-[2px] w-6 bg-white"></span>
              <span className="h-[2px] w-6 bg-white"></span>
            </span>
          )}
        </button>

      </div>

      <div
        className={`mx-auto grid max-w-7xl overflow-hidden transition-all duration-300 md:hidden ${
          isMenuOpen ? "max-h-[360px] pt-4 opacity-100" : "max-h-0 pt-0 opacity-0"
        }`}
      >
        <div className="border-t border-accent/25 bg-[#0d0d0d] px-2 py-3 shadow-inner">
          <div className="grid gap-1 text-right text-sm font-semibold uppercase tracking-[0.16em]">
            {links.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-full px-4 py-3 text-white/85 transition hover:bg-accent/15 hover:text-accent"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
