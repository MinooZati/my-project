import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { OriginCard } from "@/components/origin-card";
import { QuoteBanner } from "@/components/quote-banner";
import { origins } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Single-Origin Beans | RoastCraft",
  description: "Explore our current single-origin coffee harvests.",
};

export default function BeansPage() {
  return (
    <>
      <Hero
        image="/beans.jpg"
        eyebrow="CURRENT HARVEST"
        title="Single-Origin Harvests"
        subtitle="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-6 pt-12">
        <section>
          <SectionHeading
            eyebrow="SEASONAL LINEUP"
            title="Our Current Coffee Lots"
            description="Whole bean 340g bags, roasted to order every week and stamped with origin details."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {origins.map((origin) => (
              <OriginCard key={origin.title} origin={origin} />
            ))}
          </div>
        </section>

        <QuoteBanner
          quote="Every lot is single-farm traceable, blind-cupped on arrival, and roasted to highlight its natural sweetness."
          label="DIRECT-TRADE SOURCING STANDARD"
        />
      </div>
    </>
  );
}
