import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";
import type { Creator } from "@/content/creators";

type CreatorGridProps = {
  id?: string;
  eyebrow: string;
  title: string;
  creators: Creator[];
  ctaLabel: string;
  ctaHref: string;
};

/** Every creator at once. Names show on hover or keyboard focus. */
export function CreatorGrid({ id, eyebrow, title, creators, ctaLabel, ctaHref }: CreatorGridProps) {
  return (
    <Section id={id}>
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

      <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {creators.map((creator, i) => (
          <li key={creator.name}>
            <div
              tabIndex={0}
              className="group relative overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <ImageReveal
                src={creator.image}
                alt={creator.name}
                width={480}
                height={640}
                delay={Math.min(i % 5, 4) * 0.05}
                sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-ink/55 to-transparent px-4 pb-4 pt-12 text-body font-medium text-paper opacity-0 transition-opacity duration-300 ease-expo-out group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {creator.name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
