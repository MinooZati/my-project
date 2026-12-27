type FeatureCardProps = {
  title: string;
  description: string;
  meta: string;
  number?: string;
  icon?: string;
};

export function FeatureCard({
  title,
  description,
  meta,
  number,
  icon,
}: FeatureCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900 p-6 transition hover:border-amber-500/40">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs font-bold text-amber-400">
        {number ?? icon ?? "✦"}
      </div>

      <h3 className="mt-5 text-base font-bold text-white">{title}</h3>

      <p className="mt-2 text-xs leading-5 text-stone-400">{description}</p>

      <p className="mt-4 text-[10px] font-bold text-amber-500">{meta}</p>
    </article>
  );
}
