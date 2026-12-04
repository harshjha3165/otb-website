import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { CTA } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { experienceTypes } from "@/content/experiences";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Brand Experiences",
  description:
    "Brand, exclusive, and launch experiences — how OTB turns activations and hospitality into moments people remember.",
  path: "/experiences",
  image: "/images/photos/services-03-experience-curation.jpg",
});

export default function ExperiencesPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="Experience Curation"
          title="Moments people genuinely connect with."
          emphasis="connect"
          description="From bespoke launches to invitation-only gatherings, every experience we curate is built around one question: what should someone feel."
        />
      </Section>

      {experienceTypes.map((exp, i) => (
        <Section key={exp.slug} tone={i % 2 === 0 ? "paper" : "chalk"}>
          <div
            className={cn(
              "grid gap-12 lg:grid-cols-2 lg:gap-20",
              i % 2 === 1 && "lg:[&>*:first-child]:order-2"
            )}
          >
            <ImageReveal
              src={exp.image}
              alt={exp.imageAlt}
              width={960}
              height={1080}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[8/9] w-full object-cover"
            />
            <div className="flex flex-col justify-center">
              <span className="text-eyebrow uppercase text-ash">
                0{i + 1}
              </span>
              <TextReveal
                as="h2"
                text={exp.title}
                delay={0.1}
                className="mt-4 font-display text-display-m text-ink"
              />
              <Reveal as="p" delay={0.25} className="mt-6 max-w-measure text-body-l text-ash">
                {exp.expanded}
              </Reveal>
            </div>
          </div>
        </Section>
      ))}

      <CTA
        title="Which experience does your brand need?"
        emphasis="need"
        description="Most launches draw on more than one type. Let's figure out the right mix together."
        ctaLabel="Plan an experience"
        ctaHref="/contact"
      />
    </>
  );
}
