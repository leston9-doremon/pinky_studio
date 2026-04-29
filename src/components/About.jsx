import logoUrl from "../../image ps.png";

export default function About() {
  return (
    <section className="bg-white px-6 pb-8 pt-4 md:px-10">
      <div className="paper-panel mx-auto grid max-w-[1120px] gap-8 px-7 py-8 md:grid-cols-[0.28fr_0.44fr_0.28fr] md:px-10">
        <div className="flex items-center justify-center">
          <div className="relative grid h-44 w-44 place-items-center rounded-full border border-dashed border-gold/70 bg-white">
            <div className="absolute inset-3 rounded-full border border-accent/40" />
            <img src={logoUrl} alt="Pinky Studio logo" className="relative h-28 w-32 object-contain" />
            <span className="absolute bottom-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Est. 1987
            </span>
          </div>
        </div>

        <div className="self-center text-center">
          <h2 className="font-heading text-3xl leading-tight md:text-4xl">
            Love Captured <span className="font-script text-5xl text-gold">Perfectly</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[520px] text-sm leading-6">
            At Pinky Studio, we promise to capture your most precious moments with authenticity,
            creativity, and care. From our first conversation to final delivery, we are committed to
            quality, timely service, and memories you will cherish forever.
          </p>
        </div>

        <div className="flex items-center justify-center md:justify-end">
          <div className="rotate-[4deg] border-2 border-accent bg-[#111] p-5 text-center text-white shadow-xl">
            <img src={logoUrl} alt="Pinky Studio logo" className="mx-auto h-24 w-32 object-contain" />
            <p className="mt-2 text-sm uppercase tracking-[0.28em] text-accent">Say it in Pictures</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-white/60">Est. 1987</p>
          </div>
        </div>
      </div>
    </section>
  );
}
