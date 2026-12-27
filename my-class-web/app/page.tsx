import { Hero } from "@/components/hero";
import { StatsBar } from "@/components/stats-bar";
import { SectionHeading } from "@/components/section-heading";
import { FeatureCard } from "@/components/feature-card";
import { QuoteBanner } from "@/components/quote-banner";
import { homeFeatures, homeStats } from "@/data/coffee-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | RoastCraft",
  description: "Crafted coffee, roasted daily.",
};

export default function HomePage() {
  return (
    <>
      <Hero
        image="/home.jpg"
        eyebrow="SMALL-BATCH ROASTERY"
        title="Crafted Coffee, Roasted Daily"
        subtitle="Small-batch specialty espresso and filter coffee sourced directly from independent farms."
      />

      <div className="relative z-10 mx-auto -mt-5 max-w-6xl space-y-14 px-6">
        <StatsBar stats={homeStats} />

        <section>
          <SectionHeading
            eyebrow="WHY ROASTCRAFT"
            title="Every Cup Starts With Craft"
            description="We combine transparent farm partnerships with precision drum roasting so every bag tastes extraordinary."
            align="center"
          />

          <div className="grid gap-4 md:grid-cols-3">
            {homeFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                number={`0${index + 1}`}
                title={feature.title}
                description={feature.description}
                meta={feature.meta}
              />
            ))}
          </div>
        </section>

        <QuoteBanner
          quote="Great coffee is never rushed — it begins at high altitude, develops inside the drum, and shines in a warm cup."
          label="ROASTCRAFT ROASTERY PHILOSOPHY"
        />
      </div>
    </>
  );
}
