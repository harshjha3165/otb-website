"use client";

import { useState } from "react";
import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Eyebrow } from "@/components/ui";
import type { ApproachPhase } from "@/content/approach";
import { cn } from "@/lib/utils";

type ProcessTimelineProps = {
  eyebrow: string;
  title: string;
  phases: ApproachPhase[];
};

export function ProcessTimeline({ eyebrow, title, phases }: ProcessTimelineProps) {
  const [active, setActive] = useState(0);
  const phase = phases[active]!;

  return (
    <Section tone="chalk">
      <Eyebrow>{eyebrow}</Eyebrow>
      <TextReveal
        as="h2"
        text={title}
        delay={0.1}
        className="mt-5 max-w-2xl font-display text-display-m text-ink"
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ol className="border-t border-hairline">
          {phases.map((p, i) => (
            <li key={p.number} className="border-b border-hairline">
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-current={active === i}
                className={cn(
                  "flex w-full items-baseline gap-6 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  active === i ? "text-ink" : "text-ash hover:text-ink"
                )}
              >
                <span className="text-caption text-ash">{p.number}</span>
                <span className="font-display text-2xl md:text-3xl">
                  {p.title}
                </span>
              </button>
              {active === i && (
                <p className="pb-6 pl-[3.25rem] pr-4 text-body text-ash lg:hidden">
                  {p.description}
                </p>
              )}
            </li>
          ))}
        </ol>

        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
          <ImageReveal
            key={phase.number}
            src={phase.image}
            alt={phase.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            containerClassName="absolute inset-0 rounded-2xl"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
          />
          <Reveal
            key={`${phase.number}-copy`}
            className="pointer-events-none absolute inset-x-0 bottom-0 p-8"
          >
            <p className="max-w-sm text-body text-paper">{phase.description}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
