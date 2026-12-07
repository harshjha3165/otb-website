import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { HeroStatement, ServicePillars, ShowcaseRow } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { brands, collectiveCopy } from "@/content/brands";
import { creators } from "@/content/creators";
import { services } from "@/content/services";
import { workCopy } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: workCopy.description,
  path: "/work",
  image: "/images/photos/services-01-brand-consulting.jpg",
});

export default function WorkPage() {
  return (
    <>
      <Section className="pb-0">
        <PageHeader
          eyebrow={workCopy.eyebrow}
          title={workCopy.title}
          emphasis={workCopy.emphasis}
          description={workCopy.description}
        />
        <Reveal delay={0.45}>
          <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {workCopy.sections.map((section) => (
              <a
                key={section.href}
                href={section.href}
                className="border-b border-ink/30 pb-1 text-eyebrow font-semibold uppercase text-ink transition-colors hover:border-ink"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </Reveal>
      </Section>

      <div id="services" className="scroll-mt-20">
        <ServicePillars pillars={services} />
      </div>

      <ShowcaseRow
        id="brands"
        kind="brands"
        eyebrow={workCopy.brands.eyebrow}
        title={workCopy.brands.title}
        items={brands}
        ctaLabel={collectiveCopy.brands.ctaLabel}
        ctaHref={collectiveCopy.brands.ctaHref}
        className="pb-0"
      />

      <ShowcaseRow
        id="creators"
        kind="creators"
        eyebrow={workCopy.creators.eyebrow}
        title={workCopy.creators.title}
        items={creators}
        ctaLabel={workCopy.creators.ctaLabel}
        ctaHref={collectiveCopy.creators.ctaHref}
      />

      <HeroStatement
        dark
        label="Get in touch"
        title="Ready to build something worth remembering?"
        linkLabel="Let's talk"
        linkHref="/contact"
      />
    </>
  );
}
