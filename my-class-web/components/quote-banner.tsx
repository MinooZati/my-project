type QuoteBannerProps = {
  quote: string;
  label: string;
};

export function QuoteBanner({ quote, label }: QuoteBannerProps) {
  return (
    <section className="rounded-xl border border-amber-500/30 bg-gradient-to-r from-stone-900 to-stone-900/80 px-6 py-9 text-center md:px-12 md:py-10">
      <blockquote className="mx-auto max-w-3xl text-base font-semibold leading-7 text-white md:text-lg">
        “{quote}”
      </blockquote>

      <p className="mt-4 text-[10px] font-bold tracking-widest text-amber-500">
        {label.toUpperCase()}
      </p>
    </section>
  );
}
