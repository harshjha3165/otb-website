import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { CTA, ServicePillars } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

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

      <ServicePillars pillars={services} />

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
