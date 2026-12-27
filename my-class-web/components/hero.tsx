import Image from "next/image";

type HeroProps = {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

export function Hero({ image, eyebrow, title, subtitle }: HeroProps) {
  return (
    <section className="relative flex min-h-[480px] items-center overflow-hidden md:min-h-[510px]">
      <Image
        src={image}
        alt="RoastCraft specialty coffee"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/85 to-stone-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/25" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 pt-28">
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-amber-400">
            {eyebrow}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-[54px]">
            {title}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-7 text-stone-200 md:text-base">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
