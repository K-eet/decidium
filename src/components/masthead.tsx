export default function Masthead() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).replace(/, (\d{4})$/, " $1").toUpperCase();

  return (
    <header className="border-b-4 border-double border-ink px-8 pt-5 pb-4 text-center">
      <div className="relative flex justify-between items-center text-sm uppercase tracking-widest text-ink-dim mb-3 font-body">
        <span>{today}</span>
        <span className="absolute left-1/2 -translate-x-1/2">Est. 2026</span>
        <span>decidium.app</span>
      </div>
      <h1 className="font-display text-5xl lg:text-7xl font-black italic leading-none tracking-tight text-ink">
        Decidium
      </h1>
      <p className="font-fell italic text-lg text-ink-dim mt-2 leading-snug">
        Your Personal Council of LLMs
      </p>
    </header>
  );
}
