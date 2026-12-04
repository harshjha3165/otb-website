import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { CTA } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Brand consulting and campaign execution, culture and community, and experience curation — the three pillars of OTB's work.",
  path: "/services",
  image: "/images/photos/services-01-brand-consulting.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="Our Expertise"
          title="Three pillars, one discipline."
          emphasis="discipline"
          description="Every engagement draws from the same three pillars — consulting and campaigns, culture and community, and curated experience."
        />
      </Section>

      {services.map((pillar, i) => (
        <Section key={pillar.number} tone={i % 2 === 0 ? "paper" : "chalk"}>
          <div
            className={cn(
              "grid gap-12 lg:grid-cols-2 lg:gap-20",
              i % 2 === 1 && "lg:[&>*:first-child]:order-2"
            )}
          >
            <ImageReveal
              src={pillar.image}
              alt={pillar.imageAlt}
              width={960}
              height={1080}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[8/9] w-full object-cover"
            />
            <div className="flex flex-col justify-center">
              <span className="font-display text-4xl text-ash">
                {pillar.number}
              </span>
              <TextReveal
                as="h2"
                text={pillar.title}
                delay={0.1}
                className="mt-4 font-display text-display-m text-ink"
              />

              <div className="mt-10 flex flex-col divide-y divide-hairline border-t border-hairline">
                {pillar.subServices.map((sub, j) => (
                  <Reveal key={sub.title} delay={0.1 * j} className="py-6">
                    <h3 className="font-display text-xl text-ink">
                      {sub.title}
                    </h3>
                    <p className="mt-2 max-w-measure text-body text-ash">
                      {sub.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CTA
        title="Not sure which pillar you need?"
        emphasis="need"
        description="Most partnerships draw from all three. Let's talk through what your brand actually needs."
        ctaLabel="Talk to us"
        ctaHref="/contact"
      />
    </>
  );
}
