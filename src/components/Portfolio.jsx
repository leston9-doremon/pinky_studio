import logoUrl from "../../image ps.png";

export default function Portfolio() {
  return (
    <section className="relative bg-white px-6 pb-8 pt-1 md:px-10">
      <div className="gold-spray absolute right-3 top-4 h-48 w-32 opacity-45" />

      <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <article className="black-paper relative z-10 px-8 py-8 text-white shadow-xl md:px-10">
          <h2 className="font-heading text-4xl leading-[0.98] md:text-[42px]">
            Why Choose
            <br />
            <span className="text-accent">Pinky Studio?</span>
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-5">
            {[
              "Trusted for over 5,000 events across India and counting.",
              "Flexible pricing and service bundles suited for every budget, from small family events to large destination weddings.",
              "We do not just shoot. We create legacies with creative storytelling, cultural understanding, and seamless service."
            ].map((item) => (
              <li key={item} className="grid grid-cols-[20px_1fr] gap-3">
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full border border-accent text-xs text-accent">
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6.2 4.7 9 10 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="mt-6 flex w-48 items-center justify-between bg-accent px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-gold">
            Book Us <span aria-hidden="true">&rsaquo;</span>
          </button>
        </article>

        <div className="relative min-h-[360px] md:min-h-[430px]">
          <div className="absolute left-0 top-10 w-[92%] rotate-[-3deg] bg-white p-3 shadow-2xl md:left-7 md:w-[82%]">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=90"
              alt="Bride and groom seated on a royal sofa"
              className="h-[300px] w-full object-cover md:h-[350px]"
            />
          </div>

          <div className="absolute bottom-5 right-0 z-20 w-[260px] rotate-[2deg] bg-[#111] p-4 text-white shadow-2xl md:w-[310px]">
            <div className="absolute -top-16 right-8 h-24 w-32 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=360&q=85')] bg-contain bg-center bg-no-repeat drop-shadow-2xl" />
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="Pinky Studio logo" className="h-12 w-16 object-contain" />
              <p className="font-script text-3xl leading-none text-accent">Pinky Studio</p>
            </div>
          </div>

          <div className="leaf-art absolute bottom-8 right-20 h-48 w-36 rotate-[20deg] opacity-45" />
        </div>
      </div>
    </section>
  );
}
