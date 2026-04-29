import { useState } from "react";

const videos = [
  {
    title: "Adithan & Sowmya's Stunning Wedding Reception Highlights",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=620&q=85"
  },
  {
    title: "Sunil & Vani's Enchanting Pre-Wedding Journey",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=620&q=85"
  },
  {
    title: "Naresh & Nandini's love story",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=620&q=85"
  }
];

const testimonials = [
  {
    name: "Janakiram Yadav",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85",
    review:
      "We hired Pinky Studio for our engagement shoot and were beyond impressed! They made us feel at ease, captured beautiful candid and posed moments, and delivered stunning, well-edited photos that truly reflect us. The turnaround was quick and the entire experience was smooth and professional."
  },
  {
    name: "Ananya Rao",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=85",
    review:
      "Every frame felt thoughtful and full of emotion. The team understood our traditions, guided us gently, and delivered a wedding album our family keeps revisiting."
  },
  {
    name: "Rohit Menon",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=85",
    review:
      "Professional, punctual, and incredibly creative. Pinky Studio handled our corporate film and event coverage with a premium finish from start to delivery."
  },
  {
    name: "Sneha & Karthik",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&q=85",
    review:
      "They captured the tiny in-between moments we did not even notice on the day. The final photos felt natural, elegant, and completely us."
  }
];

function Stars() {
  return (
    <span className="flex gap-1 text-accent" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
          <path d="m10 1.6 2.38 5.52 5.98.55-4.51 3.95 1.33 5.86L10 14.39l-5.18 3.09 1.33-5.86-4.51-3.95 5.98-.55L10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <article className="relative rounded-[18px] border border-[#eadfce] bg-white px-6 py-6 shadow-[0_18px_38px_rgba(17,17,17,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(17,17,17,0.12)]">
      <span className="absolute right-6 top-16 font-heading text-5xl text-accent">&ldquo;</span>
      <div className="flex items-start gap-4">
        <img src={testimonial.image} alt={testimonial.name} className="h-16 w-16 rounded-full object-cover" />
        <div>
          <h3 className="text-base font-semibold">{testimonial.name}</h3>
          <Stars />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6">{testimonial.review}</p>
    </article>
  );
}

export default function Testimonials() {
  const [testimonialStart, setTestimonialStart] = useState(0);
  const mobileVisibleCount = 2;
  const desktopVisibleCount = 4;
  const visibleMobileTestimonials = Array.from({ length: mobileVisibleCount }, (_, index) => {
    return testimonials[(testimonialStart + index) % testimonials.length];
  });
  const visibleDesktopTestimonials = Array.from({ length: desktopVisibleCount }, (_, index) => {
    return testimonials[(testimonialStart + index) % testimonials.length];
  });
  const visibleEnd = Math.min(testimonialStart + mobileVisibleCount, testimonials.length);
  const desktopVisibleEnd = Math.min(testimonialStart + desktopVisibleCount, testimonials.length);

  const showNextTestimonials = () => {
    setTestimonialStart((current) => (current + 2) % testimonials.length);
  };

  const showPreviousTestimonials = () => {
    setTestimonialStart((current) => (current - 2 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative bg-white px-6 py-7 md:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-8 lg:grid-cols-[0.62fr_1fr] lg:items-start">
          <div>
            <p className="font-script text-5xl leading-none text-gold">Client Love</p>
            <h2 className="-mt-1 font-heading text-4xl leading-none md:text-5xl">Testimonials</h2>
            <div className="mt-3 h-1 w-14 bg-accent" />
          </div>

          <div className="grid gap-5 md:hidden">
            {visibleMobileTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}

            <div className="mt-1 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Show previous testimonials"
                onClick={showPreviousTestimonials}
                className="grid h-10 w-10 place-items-center rounded-full border border-accent bg-[#080808] text-accent shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition hover:bg-accent hover:text-black"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M16 10H5M9 5l-5 5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/55">
                {testimonialStart + 1}-{visibleEnd} / {testimonials.length}
              </span>

              <button
                type="button"
                aria-label="Show next testimonials"
                onClick={showNextTestimonials}
                className="grid h-10 w-10 place-items-center rounded-full border border-accent bg-[#080808] text-accent shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition hover:bg-accent hover:text-black"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="hidden gap-5 md:grid md:grid-cols-2">
            {visibleDesktopTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>

        </div>

        <div className="mt-5 hidden w-full items-center justify-end gap-4 md:flex">
          <button
            type="button"
            aria-label="Show previous testimonials"
            onClick={showPreviousTestimonials}
            className="grid h-10 w-10 place-items-center rounded-full border border-accent bg-[#080808] text-accent shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition hover:bg-accent hover:text-black"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M16 10H5M9 5l-5 5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/55">
            {testimonialStart + 1}-{desktopVisibleEnd} / {testimonials.length}
          </span>

          <button
            type="button"
            aria-label="Show next testimonials"
            onClick={showNextTestimonials}
            className="grid h-10 w-10 place-items-center rounded-full border border-accent bg-[#080808] text-accent shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition hover:bg-accent hover:text-black"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="relative mt-10">
          <p className="font-script text-5xl leading-none text-gold">Real Stories.</p>
          <h2 className="-mt-1 font-heading text-4xl leading-none md:text-5xl">Genuine Moments.</h2>
          <div className="mt-3 h-1 w-12 bg-accent" />

          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {videos.map((video) => (
              <article key={video.title} className="group text-center">
                <div className="relative overflow-hidden rounded-md shadow-lg">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="h-36 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-black/15 transition group-hover:bg-black/25" />
                  <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/20 text-white shadow-xl">
                    <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[15px] border-y-transparent border-l-white" />
                  </span>
                </div>
                <h3 className="mx-auto mt-3 max-w-[190px] text-sm font-medium leading-5">{video.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
