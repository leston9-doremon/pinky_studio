const stats = [
  ["1,300+", "Reviews"],
  ["5,000+", "Events Covered"],
  ["40+", "Years Experience"]
];

export default function Stats() {
  return (
    <section className="bg-white px-5 py-2 md:px-10">
      <div className="black-paper relative mx-auto flex max-w-[1180px] flex-col items-center gap-7 overflow-hidden px-8 py-6 text-white shadow-xl md:flex-row md:justify-between md:px-12">
        <div className="leaf-art absolute bottom-0 right-5 h-24 w-36 rotate-12 opacity-45" />
        <div className="text-center font-script text-4xl leading-[0.9] text-accent md:w-52 md:text-left">
          Trusted by
          <br />
          Thousands <span className="font-body text-2xl">&hearts;</span>
        </div>
        <div className="hidden h-14 w-px bg-accent/55 md:block" />
        {stats.map(([value, label]) => (
          <div key={label} className="min-w-[190px] text-center">
            <p className="font-heading text-4xl leading-none text-accent md:text-5xl">{value}</p>
            <p className="mt-2 text-sm">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
