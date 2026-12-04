import { Container } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";

type HeroProps = {
  eyebrow: string;
  pillars: string[];
  title: string;
  emphasis: string;
  positioning: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function Hero({
  eyebrow,
  pillars,
  title,
  emphasis,
  positioning,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
}: HeroProps) {
  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-end overflow-hidden bg-ink text-paper">
      <ImageReveal
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        containerClassName="absolute inset-0 rounded-none"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10"
      />

      <Container className="relative z-10 flex flex-col gap-16 pb-16 pt-32 md:pb-20">
        <div>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <TextReveal
            as="h1"
            text={title}
            emphasis={emphasis}
            delay={0.15}
            className="mt-6 max-w-4xl font-display text-display-xl text-paper"
          />
          <Reveal
            as="p"
            delay={0.6}
            className="mt-8 max-w-xl text-body-l text-paper/80"
          >
            {positioning}
          </Reveal>
          <Reveal delay={0.75} className="mt-10">
            <Button href={ctaHref} variant="inverse">
              {ctaLabel}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.9}>
          <ul className="flex flex-wrap divide-x divide-paper/20 border-t border-paper/20 pt-6">
            {pillars.map((pillar) => (
              <li
                key={pillar}
                className="px-4 text-eyebrow uppercase text-paper/70 first:pl-0"
              >
                {pillar}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
