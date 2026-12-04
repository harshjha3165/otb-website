import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { CTA, ProcessTimeline } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { approach } from "@/content/approach";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Approach",
  description:
    "Discover, strategize, curate, activate, amplify, evolve — the six-phase framework behind every OTB partnership.",
  path: "/approach",
  image: "/images/photos/approach-01-discover.jpg",
});

export default function ApproachPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="Our Approach"
          title="A framework built for lasting brand value."
          emphasis="value"
          description="Every partnership moves through the same six phases — from understanding your brand to measuring the impact we've built together."
        />
      </Section>

      <ProcessTimeline
        eyebrow="The Six Phases"
        title="Discover. Strategize. Curate. Activate. Amplify. Evolve."
        phases={approach}
      />

      <CTA
        title="Ready to start the first phase?"
        emphasis="phase"
        description="Every framework starts with a conversation. Tell us about your brand."
        ctaLabel="Get in touch"
        ctaHref="/contact"
      />
    </>
  );
}
