import type { Cafe } from "@/data/coffee-data";

type CafeCardProps = {
  cafe: Cafe;
};

export function CafeCard({ cafe }: CafeCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900 p-5">
      <p className="text-[10px] font-bold tracking-widest text-amber-500">
        {cafe.area}
      </p>

      <h3 className="mt-3 text-base font-bold text-white">{cafe.name}</h3>

      <p className="mt-3 whitespace-pre-line text-xs leading-5 text-stone-300">
        {cafe.address}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {cafe.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-stone-800 px-2 py-1 text-[10px] text-stone-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-4 border-t border-stone-800 pt-4 text-[10px] text-stone-400">
        {cafe.hours}
      </p>
    </article>
  );
}
