import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";
import type { Brand } from "@/content/brands";

type BrandGridProps = {
  eyebrow: string;
  title: string;
  brands: Brand[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function BrandGrid({
  eyebrow,
  title,
  brands,
  ctaLabel,
  ctaHref,
}: BrandGridProps) {
  return (
    <Section tone="chalk">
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
        {ctaHref && ctaLabel && (
          <Reveal delay={0.2}>
            <Button href={ctaHref} variant="secondary">
              {ctaLabel}
            </Button>
          </Reveal>
        )}
      </div>

      <div className="mt-16 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand, i) => (
          <Reveal key={brand.name} delay={Math.min(i, 8) * 0.04}>
            <div
              tabIndex={0}
              className="group relative flex aspect-square items-center justify-center overflow-hidden bg-paper p-6 text-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
            >
              {brand.unlabelled ? (
                <>
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl text-hairline transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
                  >
                    ?
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center px-4 text-caption text-ash opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    Mark pending client confirmation
                  </span>
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl text-ash transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
                  >
                    {brand.name.charAt(0)}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center px-4 text-caption font-medium text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {brand.name}
                  </span>
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
