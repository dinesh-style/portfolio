export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment =
    align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-3xl text-center lg:text-left mx-auto lg:mx-0";

  return (
    <div className={alignment}>
      <span className="inline-flex rounded-full bg-brand-blue-soft px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs font-extrabold uppercase tracking-[0.24em] text-brand-blue">
        {eyebrow}
      </span>
      <h2 className="mt-4 md:mt-5 font-display text-2xl md:text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 md:mt-4 text-sm md:text-base leading-6 md:leading-7 text-slate-600 sm:text-lg">
        {description}
      </p>
    </div>
  );
}
