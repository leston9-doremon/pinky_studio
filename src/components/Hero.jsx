import { useEffect, useState } from "react";
import logoUrl from "../../image ps.png";

const heroMobileImages = [
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=90",
    alt: "Bride and groom kissing in a warm forest ceremony"
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=90",
    alt: "Wedding couple portrait with bouquet"
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1100&q=90",
    alt: "Couple in mountain landscape"
  }
];

export default function Hero() {
  const [activeMobileImage, setActiveMobileImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveMobileImage((current) => (current + 1) % heroMobileImages.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-bg hero-frame relative overflow-hidden px-5 pb-14 pt-6 md:px-10 lg:min-h-[700px] lg:pb-16 lg:pt-8">
      <div className="hero-frame__corner hero-frame__corner--tl"></div>
      <div className="hero-frame__corner hero-frame__corner--tr"></div>
      <div className="hero-frame__corner hero-frame__corner--bl"></div>
      <div className="hero-frame__corner hero-frame__corner--br"></div>
      <div className="pointer-events-none absolute left-[24%] top-24 hidden -rotate-6 font-script text-[158px] leading-none text-[#E7AA00]/[0.08] xl:block">
        love stories
      </div>
      <div className="pointer-events-none absolute right-[-70px] top-0 h-full w-[44%] bg-gradient-to-l from-[#F4B400]/14 via-[#F4B400]/5 to-transparent"></div>
      <div className="pointer-events-none absolute right-[9%] top-20 h-[520px] w-[520px] rounded-full border border-[#E7AA00]/20"></div>
      <div className="pointer-events-none absolute right-[17%] top-44 h-[280px] w-[280px] rounded-full border border-[#E7AA00]/15"></div>
      <div className="torn-strip pointer-events-none absolute left-[39%] top-24 hidden h-24 w-[460px] rotate-[-4deg] opacity-55 md:block"></div>
      <div className="hero-flourish left-[18%] top-12 rotate-[-8deg] opacity-30 max-md:hidden"></div>
      <div className="hero-flourish bottom-12 right-[5%] rotate-[26deg] scale-75 opacity-35"></div>
      <div className="gold-speckles pointer-events-none absolute -right-8 top-40 h-72 w-64 opacity-55"></div>
      <div className="gold-speckles pointer-events-none absolute -left-8 bottom-16 h-32 w-72 opacity-45"></div>
      <div className="pointer-events-none absolute left-[33%] top-[58%] h-px w-96 rotate-[-8deg] bg-gradient-to-r from-transparent via-[#E7AA00]/35 to-transparent"></div>

      <div className="relative z-20 mx-auto mb-8 hidden max-w-sm flex-col items-center overflow-hidden rounded-b-full border-x-2 border-b-2 border-[#E7AA00] bg-[#080808] px-8 pb-7 pt-5 text-center text-white shadow-[0_18px_45px_rgba(0,0,0,0.22)] lg:absolute lg:left-8 lg:top-0 lg:mb-0 lg:flex lg:h-[390px] lg:w-72 lg:max-w-none lg:pb-0 lg:pt-7">
        <div className="absolute inset-x-5 top-3 flex justify-between opacity-55">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index} className="h-2 w-2 rounded-sm border border-[#E7AA00]"></span>
          ))}
        </div>
        <p className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-heading text-[92px] leading-none text-[#E7AA00]/[0.11]">
          P
        </p>
        <div className="absolute left-4 top-8 h-20 w-px bg-gradient-to-b from-transparent via-[#E7AA00] to-transparent opacity-60"></div>
        <div className="absolute right-4 top-24 grid grid-cols-2 gap-1 opacity-70">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index} className="h-1 w-1 rounded-full bg-[#E7AA00]"></span>
          ))}
        </div>
        <div className="absolute bottom-14 right-5 h-12 w-12 rounded-full border border-[#E7AA00]/35"></div>
        <div className="absolute bottom-[68px] right-8 h-6 w-6 rounded-full border border-[#E7AA00]/45"></div>

        <div className="relative z-10 mb-3 grid h-20 w-20 place-items-center overflow-hidden rounded-full border border-[#E7AA00] bg-[#111111] p-1 shadow-[0_10px_20px_rgba(244,180,0,0.22)] lg:mb-3 lg:h-20 lg:w-20">
          <img src={logoUrl} alt="Pinky Studio logo" className="h-full w-full rounded-full object-cover" />
        </div>
        <p className="relative z-10 mb-3 whitespace-nowrap font-script text-4xl leading-none lg:mb-4 lg:text-[42px]">
          Pinky Studio
        </p>
        <p className="relative z-10 mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
          Est. 1987
        </p>
        <div className="relative z-10 mb-5 h-px w-24 bg-[#E7AA00] lg:mb-6"></div>
        <p className="relative z-10 font-script text-[46px] leading-[0.9] text-[#E7AA00] lg:text-[48px]">
          Let the
          <br />
          memories
          <br />
          live
        </p>
      </div>

      <div className="relative mx-auto min-h-[900px] max-w-[1180px] md:min-h-[760px] xl:ml-60 xl:min-h-[700px]">
        <div className="absolute right-0 top-8 z-10 w-full md:hidden">
          <div className="deckle-top relative h-[390px] w-full overflow-hidden shadow-2xl">
            {heroMobileImages.map((image, index) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  activeMobileImage === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {heroMobileImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Show hero image ${index + 1}`}
                onClick={() => setActiveMobileImage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeMobileImage === index ? "w-8 bg-[#E7AA00]" : "w-2.5 bg-[#111111]/25"
                }`}
              ></button>
            ))}
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=90"
          alt="Bride and groom kissing in a warm forest ceremony"
          className="deckle-top absolute right-0 top-8 z-10 hidden h-[390px] w-[min(100%,620px)] object-cover shadow-2xl md:block md:right-0 md:top-16 md:h-[470px] md:w-[520px] xl:right-[22%] xl:top-20 xl:w-[560px]"
        />

        <img
          src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=780&q=90"
          alt="Couple seated together in golden outdoor light"
          className="absolute right-[-18px] top-[430px] z-10 hidden h-72 w-52 rounded-t-full border border-[#E7AA00] object-cover shadow-xl md:block md:right-[-34px] md:top-6 md:h-[340px] md:w-64 xl:right-[-58px] xl:h-[360px] xl:w-72"
        />

        <div className="absolute bottom-24 right-[-52px] z-40 rotate-1 bg-[#f3eadf] p-3 shadow-2xl max-xl:hidden">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=620&q=90"
            alt="Wedding couple portrait with bouquet"
            className="h-48 w-64 object-cover lg:h-52 lg:w-72"
          />
        </div>

        <div className="paper memory-label absolute left-0 top-[500px] z-30 w-[min(92vw,520px)] px-8 py-10 shadow-2xl md:left-0 md:top-[250px] md:w-[440px] md:px-12 md:py-10 xl:left-0 xl:top-[265px] xl:w-[500px] xl:px-14 xl:py-11">
          <span className="absolute left-9 top-5 z-20 h-4 w-24 -rotate-6 bg-[#F4B400]/45 shadow-sm"></span>
          <span className="absolute right-10 top-8 z-20 h-5 w-20 rotate-6 bg-white/70 shadow-sm"></span>
          <h2 className="relative z-10 mb-7 text-[#111111]">
            <span className="block font-body text-2xl font-bold uppercase tracking-[0.18em] text-[#D89C00] md:text-[32px]">
              You create
            </span>
            <span className="my-1 block font-heading text-[50px] font-bold uppercase leading-[0.92] tracking-wide text-[#111111] md:text-[70px]">
              Memories
            </span>
            <span className="block font-body text-[26px] font-semibold uppercase leading-tight tracking-[0.12em] md:text-[34px]">
              We capture it
            </span>
          </h2>
          <button className="relative z-10 -rotate-2 border border-[#111111]/10 bg-[#F4B400] px-9 py-3 text-sm font-semibold uppercase tracking-widest text-black shadow-[5px_6px_0_rgba(17,17,17,0.12)] transition hover:rotate-0 hover:bg-[#C9A646]">
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}
