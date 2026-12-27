import type { Stat } from "@/data/coffee-data";

type StatsBarProps = {
  stats: Stat[];
};

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-stone-800 bg-stone-900 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center justify-center border-b border-stone-800 px-3 py-7 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
        >
          <p className="text-2xl font-extrabold text-amber-500 md:text-3xl">
            {stat.value}
          </p>
          <p className="mt-2 text-xs text-stone-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
