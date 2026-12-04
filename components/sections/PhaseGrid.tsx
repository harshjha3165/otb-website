import { Container } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Eyebrow } from "@/components/ui";
import type { ApproachPhase } from "@/content/approach";

type PhaseGridProps = {
  eyebrow: string;
  title: string;
  phases: ApproachPhase[];
};

/** All six phases at once, three to a row. On a laptop they fill one screen. */
export function PhaseGrid({
  eyebrow,
  title,
  phases,
}: PhaseGridProps) {
  return (
    <section className="flex flex-col bg-paper text-ink lg:h-[100svh] lg:min-h-[40rem] lg:pt-20">
      <Container className="flex min-h-0 flex-1 flex-col py-section-y lg:py-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <TextReveal
          as="h2"
          text={title}
          delay={0.1}
          className="mt-4 font-display text-display-s text-ink"
        />

        <ol className="mt-10 grid min-h-0 flex-1 gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3 lg:grid-rows-2">
          {phases.map((phase, i) => (
            <li
              key={phase.number}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl transition-transform duration-500 ease-expo-out hover:z-10 hover:scale-[1.05] lg:aspect-auto"
            >
              <ImageReveal
                src={phase.image}
                alt={phase.imageAlt}
                fill
                delay={0.06 * (i % 3)}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                containerClassName="absolute inset-0"
                // The deck photos carry a thin black frame; the zoom hides it.
                className="scale-[1.16] object-cover"
                style={{ objectPosition: phase.imagePosition }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-paper xl:p-6">
                <span className="text-eyebrow font-medium">{phase.number}</span>
                <h3 className="mt-1 font-sans text-2xl font-semibold tracking-[-0.02em]">
                  {phase.title}
                </h3>
                <p className="mt-1 max-w-sm text-caption">{phase.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
