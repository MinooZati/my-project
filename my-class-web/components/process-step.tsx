import type { Process } from "@/data/coffee-data";

type ProcessStepProps = {
  step: Process;
};

export function ProcessStep({ step }: ProcessStepProps) {
  return (
    <article className="flex gap-5 rounded-xl border border-stone-800 bg-stone-900 p-6">
      <p className="text-2xl font-extrabold text-amber-500">{step.number}</p>

      <div>
        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {step.eyebrow}
        </p>

        <h3 className="mt-2 text-base font-bold text-white">{step.title}</h3>

        <p className="mt-2 text-xs leading-5 text-stone-400">
          {step.description}
        </p>
      </div>
    </article>
  );
}
