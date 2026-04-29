import logoUrl from "../../image ps.png";

export default function Footer() {
  return (
    <footer className="bg-[#080808] px-6 py-4 text-white md:px-10">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-4 text-xs md:flex-row">
        <a href="#" className="flex items-center gap-3">
          <img src={logoUrl} alt="Pinky Studio logo" className="h-10 w-12 object-contain" />
          <span>
            <span className="block font-script text-2xl leading-none">Pinky Studio</span>
            <span className="uppercase tracking-[0.22em] text-accent">Say it in Pictures</span>
            <span className="mt-1 block uppercase tracking-[0.22em] text-white/55">Est. 1987</span>
          </span>
        </a>

        <nav className="flex flex-wrap justify-center gap-x-12 gap-y-3">
          {["Terms & Conditions", "Contact Us", "Privacy Policy", "FAQ"].map((link) => (
            <a key={link} href="#" className="transition hover:text-accent">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-accent">
          {["f", "IG", "YT", "WA"].map((item) => (
            <a key={item} href="#" className="grid h-6 w-6 place-items-center rounded-full transition hover:bg-accent hover:text-black">
              {item}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-[1120px] flex-col items-center justify-between gap-2 border-t border-white/10 pt-3 text-center text-[11px] uppercase tracking-[0.18em] text-white/60 md:flex-row">
        <p>
          Developed by{" "}
          <a
            href="https://appvertex.in"
            target="_blank"
            rel="noreferrer"
            className="text-accent transition hover:text-gold"
          >
            Appvertex
          </a>
        </p>
        <p>Built by Leston &amp; Lenstar</p>
      </div>
    </footer>
  );
}
