import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { CTA } from "@/components/sections";
import { Card, Eyebrow, PageHeader } from "@/components/ui";
import { creatorNetworkCopy } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Creator Network",
  description: creatorNetworkCopy.intro,
  path: "/creator-network",
  image: "/images/photos/services-02-culture-community.jpg",
});

export default function CreatorNetworkPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow={creatorNetworkCopy.eyebrow}
          title={creatorNetworkCopy.title}
          emphasis="count"
          description={creatorNetworkCopy.intro}
        />
      </Section>

      <Section tone="paper">
        <ImageReveal
          src="/images/photos/services-02-culture-community.jpg"
          alt="Creators and community gathered at an OTB brand activation"
          width={1600}
          height={900}
          sizes="100vw"
          className="aspect-[16/9] w-full object-cover"
        />
      </Section>

      <Section tone="chalk">
        <Eyebrow>Curation Philosophy</Eyebrow>
        <TextReveal
          as="h2"
          text="What we look for before anything else."
          delay={0.1}
          className="mt-5 max-w-2xl font-display text-display-m text-ink"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {creatorNetworkCopy.philosophy.map((item, i) => (
            <Reveal key={item.title} delay={0.1 * i}>
              <Card className="h-full">
                <h3 className="font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-4 text-body text-ash">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>Who&apos;s in the Network</Eyebrow>
            <TextReveal
              as="h2"
              text="Creators. Tastemakers. Storytellers."
              delay={0.1}
              className="mt-5 font-display text-display-m text-ink"
            />
          </div>
          <Reveal delay={0.2} className="flex flex-col justify-center">
            <p className="max-w-measure text-body-l text-ash">
              {creatorNetworkCopy.partnershipNote}
            </p>
          </Reveal>
        </div>
      </Section>

      <CTA
        title="Have creators worth introducing?"
        emphasis="introducing"
        description="We're always open to meeting creators and partners who fit the culture we build for our brands."
        ctaLabel="Introduce yourself"
        ctaHref="/contact"
      />
    </>
  );
}
