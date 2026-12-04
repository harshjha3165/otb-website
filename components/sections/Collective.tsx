import Image from "next/image";
import { Section } from "@/components/layout";
import { TextReveal } from "@/components/motion";
import { Button } from "@/components/ui";
import type { Brand } from "@/content/brands";
import type { Creator } from "@/content/creators";
import { cn } from "@/lib/utils";
import { CreatorSlider } from "./CreatorSlider";

type CollectiveProps = {
  community: {
    title: string;
    ctaLabel: string;
    ctaHref: string;
  };
  creators: Creator[];
  brandsIntro: {
    title: string;
    ctaLabel: string;
    ctaHref: string;
  };
  brands: Brand[];
};

const markStyles =
  "relative opacity-85 transition duration-500 ease-expo-out group-hover/logo:scale-105 group-hover/logo:opacity-100";

function LogoList({ brands, copy }: { brands: Brand[]; copy?: boolean }) {
  return (
    // The second copy exists only to make the loop seamless.
    <ul aria-hidden={copy || undefined} className={cn(copy && "motion-reduce:hidden")}>
      {brands.map((brand) => (
        <li key={brand.name} className="py-3">
          <div className="group/logo relative flex h-32 items-center justify-center rounded-2xl px-5 transition-shadow duration-500 ease-expo-out hover:shadow-glow sm:h-36">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-gradient-to-b from-beige/75 to-beige opacity-0 transition-opacity duration-500 ease-expo-out group-hover/logo:opacity-100"
            />
            {brand.logo ? (
              <Image
                src={brand.logo.src}
                alt={brand.unlabelled ? "Brand name to be confirmed" : brand.name}
                width={brand.logo.width}
                height={brand.logo.height}
                sizes="200px"
                className={cn(
                  "h-auto max-h-20 w-auto max-w-[85%] invert group-hover/logo:invert-0",
                  markStyles
                )}
              />
            ) : (
              <span
                className={cn(
                  "font-display text-3xl lowercase text-paper group-hover/logo:text-ink sm:text-5xl",
                  markStyles
                )}
              >
                {brand.name}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ColumnButton({ href, label }: { href: string; label: string }) {
  return (
    // Pulled left by the button's padding so its text lines up with the heading.
    <div className="-ml-7 mt-8">
      <Button href={href} variant="reveal">
        {label}
      </Button>
    </div>
  );
}

export function Collective({
  community,
  creators,
  brandsIntro,
  brands,
}: CollectiveProps) {
  const columns = [0, 1].map((n) => brands.filter((_, i) => i % 2 === n));

  return (
    <Section tone="ink">
      <div className="grid gap-24 lg:grid-cols-2 lg:gap-0">
        <div className="flex min-w-0 flex-col lg:pr-12">
          <TextReveal
            as="h2"
            text={community.title}
            className="font-display text-display-m text-paper"
          />
          <div className="mt-10">
            <CreatorSlider creators={creators} />
          </div>
          <ColumnButton href={community.ctaHref} label={community.ctaLabel} />
        </div>

        <div className="flex min-w-0 flex-col lg:border-l lg:border-graphite lg:pl-12">
          <TextReveal
            as="h2"
            text={brandsIntro.title}
            className="font-display text-display-m text-paper"
          />

          {/* Logos drift upwards. Hovering pauses a column; keyboard focus pauses both. */}
          <div
            tabIndex={0}
            role="group"
            aria-label={brandsIntro.title}
            className="group mt-10 grid h-[36rem] focus-visible:outline-paper grid-cols-2 gap-x-2 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] motion-reduce:h-auto motion-reduce:[mask-image:none]"
          >
            {columns.map((column, i) => (
              // Side padding leaves the hover glow room inside the clipped area.
              <div key={i} className="px-2 sm:px-6">
                <div
                  className={cn(
                    "hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:animate-none",
                    i === 0 ? "animate-drift-up" : "animate-drift-up-slow"
                  )}
                >
                  <LogoList brands={column} />
                  <LogoList brands={column} copy />
                </div>
              </div>
            ))}
          </div>

          <ColumnButton href={brandsIntro.ctaHref} label={brandsIntro.ctaLabel} />
        </div>
      </div>
    </Section>
  );
}
