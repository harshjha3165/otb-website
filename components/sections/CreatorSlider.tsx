import Image from "next/image";
import type { Creator } from "@/content/creators";
import { cn } from "@/lib/utils";

function CreatorCards({ creators, copy }: { creators: Creator[]; copy?: boolean }) {
  return (
    // The second copy exists only to make the loop seamless.
    <ul aria-hidden={copy || undefined} className={cn("flex", copy && "motion-reduce:hidden")}>
      {creators.map((creator) => (
        <li key={creator.name} className="pr-4">
          <div
            tabIndex={copy ? -1 : 0}
            className="group/card relative h-[17.5rem] w-[13.125rem] overflow-hidden rounded-2xl bg-graphite focus-visible:-outline-offset-2 focus-visible:outline-paper"
          >
            <Image
              src={creator.image}
              alt={creator.name}
              fill
              sizes="210px"
              className="object-cover transition-transform duration-700 ease-expo-out group-hover/card:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-3 pb-3 pt-10 text-body font-medium text-paper opacity-0 transition-opacity duration-300 ease-expo-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
            >
              {creator.name}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Two rows of creator photos sliding in opposite directions. Hover or keyboard
 * focus pauses a row; with reduced motion the rows scroll by hand instead. */
export function CreatorSlider({ creators }: { creators: Creator[] }) {
  const middle = Math.ceil(creators.length / 2);
  const rows = [creators.slice(0, middle), creators.slice(middle)];

  return (
    <div className="flex h-[36rem] flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
      {rows.map((row, i) => (
        <div key={i} className="overflow-hidden motion-reduce:overflow-x-auto">
          <div
            className={cn(
              "flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none",
              i === 0 ? "animate-slide-left" : "animate-slide-right"
            )}
          >
            <CreatorCards creators={row} />
            <CreatorCards creators={row} copy />
          </div>
        </div>
      ))}
    </div>
  );
}
