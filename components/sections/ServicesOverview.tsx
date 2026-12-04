import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Card, Eyebrow } from "@/components/ui";
import type { ServicePillar } from "@/content/services";

type ServicesOverviewProps = {
  eyebrow: string;
  title: string;
  pillars: ServicePillar[];
  ctaLabel: string;
  ctaHref: string;
};

export function ServicesOverview({
  eyebrow,
  title,
  pillars,
  ctaLabel,
  ctaHref,
}: ServicesOverviewProps) {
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

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.number} delay={0.1 * i}>
            <Card className="flex h-full flex-col">
              <span className="font-display text-3xl text-ash">
                {pillar.number}
              </span>
              <h3 className="mt-6 font-display text-2xl text-ink">
                {pillar.title}
              </h3>
              <ul className="mt-6 flex flex-1 flex-col gap-2 border-t border-hairline pt-6 text-caption text-ash">
                {pillar.subServices.map((s) => (
                  <li key={s.title}>{s.title}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
