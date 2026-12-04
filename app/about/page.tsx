import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ImageReveal, Reveal } from "@/components/motion";
import { PageHeader } from "@/components/ui";
import { CTA } from "@/components/sections";
import { aboutCopy } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: aboutCopy.paragraphs[0]!,
  path: "/about",
  image: "/images/photos/about-office.jpg",
});

export default function AboutPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="About Us"
          title="Culture, curated with purpose."
          emphasis="purpose"
          description="Out of the Box is a strategic brand-experience and cultural-marketing company. Here's what we do, who we do it with, and what we believe."
        />
      </Section>

      <Section tone="paper">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <ImageReveal
            src="/images/photos/about-office.jpg"
            alt="Inside the OTB studio"
            width={960}
            height={1200}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="flex flex-col justify-center gap-8">
            {aboutCopy.paragraphs.map((paragraph, i) => (
              <Reveal
                key={paragraph.slice(0, 24)}
                as="p"
                delay={i * 0.1}
                className={cn(
                  "max-w-measure text-body-l text-ash",
                  i === 0 && "font-display text-2xl italic text-ink"
                )}
              >
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTA
        title="Let's build something worth remembering."
        emphasis="remembering"
        ctaLabel="Start a project"
        ctaHref="/contact"
      />
    </>
  );
}
