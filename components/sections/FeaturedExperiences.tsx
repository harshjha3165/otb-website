import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";
import type { ExperienceType } from "@/content/experiences";

type FeaturedExperiencesProps = {
  eyebrow: string;
  title: string;
  experiences: ExperienceType[];
  ctaLabel: string;
  ctaHref: string;
};

export function FeaturedExperiences({
  eyebrow,
  title,
  experiences,
  ctaLabel,
  ctaHref,
}: FeaturedExperiencesProps) {
  return (
    <Section tone="paper">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextReveal
            as="h2"
            text={title}
            delay={0.1}
            className="mt-5 max-w-2xl font-display text-display-m text-ink"
          />
        </div>
        <Reveal delay={0.2}>
          <Button href={ctaHref} variant="secondary">
            {ctaLabel}
          </Button>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {experiences.map((exp, i) => (
          <Reveal key={exp.slug} delay={0.1 * i} className="flex flex-col">
            <ImageReveal
              src={exp.image}
              alt={exp.imageAlt}
              width={720}
              height={900}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <h3 className="mt-6 font-display text-2xl text-ink">{exp.title}</h3>
            <p className="mt-3 text-body text-ash">{exp.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
