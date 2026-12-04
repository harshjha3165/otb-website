import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Card, Eyebrow } from "@/components/ui";
import type { Testimonial } from "@/content/site";

type TestimonialsProps = {
  eyebrow: string;
  title: string;
  testimonials: Testimonial[];
};

// Renders nothing while content/site.ts `testimonials` is empty — the deck
// has no quotes to draw from and none may be fabricated. See CLAUDE.md §9.
export function Testimonials({ eyebrow, title, testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <Section tone="paper">
      <Eyebrow>{eyebrow}</Eyebrow>
      <TextReveal
        as="h2"
        text={title}
        delay={0.1}
        className="mt-5 max-w-2xl font-display text-display-m text-ink"
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={0.1 * i}>
            <Card className="flex h-full flex-col justify-between">
              <p className="font-display text-xl italic text-ink">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-8 border-t border-hairline pt-6 text-caption text-ash">
                <p className="font-medium text-ink">{t.name}</p>
                <p>
                  {t.role}, {t.brand}
                </p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
