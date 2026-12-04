import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Card, Eyebrow } from "@/components/ui";
import type { ServicePillar } from "@/content/services";

type ServicesOverviewProps = {
  eyebrow: string;
  title: string;
  pillars: ServicePillar[];
  ctaLabel: string;
  ctaHref: string;
  /** Sits along the bottom edge, within the same screen. */
  footer?: ReactNode;
};

export function ServicesOverview({
  eyebrow,
  title,
  pillars,
  ctaLabel,
  ctaHref,
  footer,
}: ServicesOverviewProps) {
  return (
    // On a laptop the pillars and the band below them fill exactly one screen,
    // leaving room at the top for the menu bar.
    <section className="flex flex-col bg-paper text-ink lg:min-h-[100svh] lg:pt-20">
      <Container className="flex flex-1 flex-col justify-center py-section-y lg:py-4">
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

        <div className="mt-16 grid gap-6 lg:mt-10 lg:grid-cols-3">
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
      </Container>
      {footer}
    </section>
  );
}
