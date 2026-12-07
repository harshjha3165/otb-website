"use client";

import { useRef, type KeyboardEvent } from "react";
import { Eyebrow } from "@/components/ui";
import { contactCopy, type Audience } from "@/content/contact";
import { cn } from "@/lib/utils";

type AudienceChooserProps = {
  audience: Audience;
  onChoose: (audience: Audience) => void;
};

const audiences: Audience[] = ["brand", "creator"];
const other = (audience: Audience): Audience => (audience === "brand" ? "creator" : "brand");

/** "Are you a brand or a creator?" as a square two-way switch: a black block
 * slides under the chosen option. A radio group, so arrow keys move it. */
export function AudienceChooser({ audience, onChoose }: AudienceChooserProps) {
  const refs = useRef<Record<Audience, HTMLButtonElement | null>>({ brand: null, creator: null });

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const next = other(audience);
    onChoose(next);
    refs.current[next]?.focus();
  };

  const option = (value: Audience) => ({
    ref: (node: HTMLButtonElement | null) => {
      refs.current[value] = node;
    },
    type: "button" as const,
    role: "radio",
    "aria-checked": value === audience,
    tabIndex: value === audience ? 0 : -1,
    onClick: () => onChoose(value),
    onKeyDown: onKey,
  });

  return (
    <div>
      <Eyebrow>{contactCopy.chooserLabel}</Eyebrow>
      <div
        role="radiogroup"
        aria-label={contactCopy.chooserLabel}
        className="relative mt-6 grid max-w-xl grid-cols-2 border border-ink"
      >
        {/* The black block slides under the chosen word. */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 left-0 w-1/2 bg-ink transition-transform duration-500 ease-expo-out motion-reduce:transition-none",
            audience === "creator" && "translate-x-full"
          )}
        />
        {audiences.map((value) => (
          <button
            key={value}
            {...option(value)}
            className={cn(
              "relative py-5 text-field font-medium transition-colors duration-500 ease-expo-out focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-[6px] focus-visible:outline-current",
              value === audience ? "text-paper" : "text-ash hover:text-ink"
            )}
          >
            {contactCopy.forms[value].tab}
          </button>
        ))}
      </div>
    </div>
  );
}
