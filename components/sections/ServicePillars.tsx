import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import type { ServicePillar } from "@/content/services";
import { cn } from "@/lib/utils";

/** Each pillar in full: photo, title and every service with its description. */
export function ServicePillars({ pillars }: { pillars: ServicePillar[] }) {
  return (
    <>
      {pillars.map((pillar, i) => (
        <Section key={pillar.number} className={i > 0 ? "pt-0" : undefined}>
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
              <span className="font-display text-4xl text-ash">{pillar.number}</span>
              <TextReveal
                as="h2"
                text={pillar.title}
                delay={0.1}
                className="mt-4 font-display text-display-m text-ink"
              />

              <div className="mt-10 flex flex-col divide-y divide-hairline border-t border-hairline">
                {pillar.subServices.map((sub, j) => (
                  <Reveal key={sub.title} delay={0.1 * j} className="py-6">
                    <h3 className="font-display text-xl text-ink">{sub.title}</h3>
                    <p className="mt-2 max-w-measure text-body text-ash">{sub.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}
    </>
  );
}
