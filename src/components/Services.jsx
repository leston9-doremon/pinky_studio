const services = [
  {
    title: "Wedding",
    icon: "camera",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=85",
    description: "Creative storytelling of your beautiful wedding moments."
  },
  {
    title: "Commercials",
    icon: "video",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=85",
    description: "High-quality commercial shoots that elevate your brand."
  },
  {
    title: "Corporate",
    icon: "briefcase",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=85",
    description: "Corporate photography and films that reflect your professional image."
  },
  {
    title: "Events",
    icon: "calendar",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=85",
    description: "Capturing every moment of your events with creativity and precision."
  },
  {
    title: "Studio",
    icon: "light",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=85",
    description: "Professional studio photography with perfect lighting."
  },
  {
    title: "Rental",
    icon: "camera",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=85",
    description: "Premium camera and equipment on rent."
  }
];

function ServiceIcon({ type }) {
  const common = "h-5 w-5";

  if (type === "video") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="m16 10 5-3v10l-5-3z" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 7V5h6v2" stroke="currentColor" strokeWidth="2" />
        <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M3 12h18M10 12v2h4v-2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "light") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 4h6l2 8H7zM12 12v8M8 20h8" stroke="currentColor" strokeWidth="2" />
        <path d="M4 6 2 4M20 6l2-2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 7 9.5 4h5L16 7" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="13.5" r="3.25" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Services() {
  return (
    <section className="relative z-30 -mt-1 bg-white px-5 pb-6 pt-7 md:px-9">
      <div className="gold-spray absolute left-3 top-0 h-48 w-36 opacity-70" />
      <div className="gold-spray absolute right-2 top-20 h-56 w-36 opacity-50" />

      <div className="relative mx-auto mb-6 max-w-[1200px]">
        <p className="font-script text-5xl leading-none text-gold">Our Expertise</p>
        <h2 className="-mt-1 font-heading text-4xl leading-none md:text-5xl">Services</h2>
        <div className="mt-3 h-1 w-14 bg-accent" />
      </div>

      <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto pb-4 md:gap-3 lg:overflow-visible">
        {services.map((service) => (
          <article
            key={service.title}
            className="group relative min-w-[210px] flex-1 border border-[#e8dcc9] bg-white p-2 text-center shadow-[0_10px_28px_rgba(17,17,17,0.05)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_38px_rgba(17,17,17,0.12)]"
          >
            <div className="overflow-hidden bg-soft">
              <img
                src={service.image}
                alt={`${service.title} photography`}
                className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="relative -mt-6 mb-2 flex justify-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-black shadow-[0_8px_18px_rgba(0,0,0,0.18)] ring-4 ring-white transition group-hover:bg-gold">
                <ServiceIcon type={service.icon} />
              </span>
            </div>
            <h2 className="font-heading text-2xl leading-none">{service.title}</h2>
            <p className="mx-auto mt-3 max-w-[170px] pb-3 text-sm leading-5">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
