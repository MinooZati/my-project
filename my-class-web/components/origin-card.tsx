import Image from "next/image";
import type { Origin } from "@/data/coffee-data";

type OriginCardProps = {
  origin: Origin;
};

export function OriginCard({ origin }: OriginCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900">
      <div className="relative h-40">
        <Image
          src={origin.image}
          alt={origin.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />

        <span className="absolute left-3 top-3 rounded-full border border-amber-500/50 bg-stone-950/90 px-3 py-1 text-[10px] font-semibold text-amber-400">
          {origin.roast}
        </span>
      </div>

      <div className="p-5">
        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {origin.region}
        </p>

        <h3 className="mt-2 text-base font-bold text-white">{origin.title}</h3>

        <p className="mt-2 min-h-10 text-xs leading-5 text-stone-400">
          {origin.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {origin.notes.map((note) => (
            <span
              key={note}
              className="rounded bg-stone-800 px-2 py-1 text-[10px] text-stone-200"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-stone-800 pt-4">
          <p className="text-sm font-bold text-white">
            {origin.price}{" "}
            <span className="text-[10px] font-normal text-stone-400">
              / 340g
            </span>
          </p>

          <p className="text-[10px] font-bold text-amber-500">
            {origin.score} pts
          </p>
        </div>
      </div>
    </article>
  );
}
