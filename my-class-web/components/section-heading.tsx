type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-7 max-w-xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      <p className="text-[10px] font-bold tracking-[0.18em] text-amber-500">
        {eyebrow.toUpperCase()}
      </p>

      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-6 text-stone-400">{description}</p>
      )}
    </div>
  );
}
