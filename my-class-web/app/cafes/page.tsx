import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { CafeCard } from "@/components/cafe-card";
import { FeatureCard } from "@/components/feature-card";
import { cafes, signatureDrinks } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Neighborhood Cafés | RoastCraft",
  description: "Visit our neighborhood specialty coffee cafés.",
};

export default function CafesPage() {
  return (
    <>
      <Hero
        image="/cafes.jpg"
        eyebrow="VISIT US"
        title="Warm Spaces, Slow Mornings"
        subtitle="Visit our neighborhood cafés for freshly pulled espresso, pour-overs, and calm conversation."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-6 pt-12">
        <section>
          <SectionHeading
            eyebrow="LOCATIONS"
            title="Three Neighborhood Cafés"
            description="Designed with natural oak, quiet acoustics, and dedicated slow-bar counters for unhurried coffee."
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cafes.map((cafe) => (
              <CafeCard key={cafe.name} cafe={cafe} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="BEHIND THE BAR" title="Signature Drinks" />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {signatureDrinks.map((drink) => (
              <FeatureCard
                key={drink.title}
                icon={drink.icon}
                title={drink.title}
                description={drink.description}
                meta={drink.meta}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
