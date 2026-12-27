import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { ProcessStep } from "@/components/process-step";
import { StatsBar } from "@/components/stats-bar";
import { roastingSteps, roastingStats } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Roasting Process | RoastCraft",
  description: "Discover our small-batch precision roasting process.",
};

export default function RoastingPage() {
  return (
    <>
      <Hero
        image="/roasting.jpg"
        eyebrow="OUR CRAFT"
        title="Small-Batch Precision"
        subtitle="Every drum roast is profiled by hand to bring out each origin's natural aroma and depth."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-6 pt-12">
        <section>
          <SectionHeading
            eyebrow="THE PROCESS"
            title="From Green Bean to Cup"
            description="Each origin demands its own heat curve, airflow balance, and rest window before it hits your grinder."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {roastingSteps.map((step) => (
              <ProcessStep key={step.number} step={step} />
            ))}
          </div>
        </section>

        <StatsBar stats={roastingStats} />
      </div>
    </>
  );
}
