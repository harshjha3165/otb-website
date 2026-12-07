"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import { ArrowRight } from "@/components/icons";
import { Swap } from "@/components/icons/Swap";
import { Eyebrow } from "@/components/ui";
import { contactCopy, type Audience } from "@/content/contact";
import { cn } from "@/lib/utils";

export type ChooserStyle = "words" | "sentence" | "photos" | "switch" | "headlines";

type AudienceChooserProps = {
  style: ChooserStyle;
  audience: Audience;
  onChoose: (audience: Audience) => void;
};

const audiences: Audience[] = ["brand", "creator"];
const other = (audience: Audience): Audience => (audience === "brand" ? "creator" : "brand");
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

/** Ways of asking "Are you a brand or a creator?". Every style except the
 * sentence is a two-option radio group: arrow keys move between options. */
export function AudienceChooser({ style, audience, onChoose }: AudienceChooserProps) {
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

  if (style === "sentence") {
    const { sentence } = contactCopy;
    return (
      <p className="font-display text-display-l text-ink">
        {sentence.lead}{" "}
        <button
          type="button"
          onClick={() => onChoose(other(audience))}
          aria-label={sentence.switchLabel(
            contactCopy.forms[audience].word,
            contactCopy.forms[other(audience)].word
          )}
          className={cn("group inline-flex items-center gap-3 align-baseline", focusRing)}
        >
          {/* Both words share one cell, so the line never shifts; the chosen
              one rolls into view. */}
          <span className="inline-grid overflow-hidden border-b border-ink pb-1 italic">
            {audiences.map((value) => (
              <span
                key={value}
                aria-hidden="true"
                className={cn(
                  "[grid-area:1/1] transition duration-700 ease-expo-out motion-reduce:transition-none",
                  value === audience
                    ? "translate-y-0 opacity-100"
                    : value === "brand"
                      ? "-translate-y-full opacity-0"
                      : "translate-y-full opacity-0"
                )}
              >
                {contactCopy.forms[value].word}
              </span>
            ))}
          </span>
          <Swap className="h-[0.45em] w-[0.45em] shrink-0 text-ash transition-transform duration-500 ease-expo-out group-hover:rotate-180 group-hover:text-ink" />
        </button>
      </p>
    );
  }

  if (style === "photos") {
    return (
      <div>
        <Eyebrow>{contactCopy.chooserLabel}</Eyebrow>
        <div
          role="radiogroup"
          aria-label={contactCopy.chooserLabel}
          className="mt-6 grid max-w-3xl grid-cols-2 gap-3 sm:gap-5"
        >
          {audiences.map((value) => {
            const selected = value === audience;
            const { image, word } = contactCopy.forms[value];
            return (
              <button
                key={value}
                {...option(value)}
                className={cn("group relative aspect-[4/5] overflow-hidden rounded-2xl text-left", focusRing)}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 380px, 50vw"
                  className={cn(
                    "object-cover transition duration-700 ease-expo-out",
                    selected ? "scale-100" : "scale-105 opacity-60 grayscale group-hover:opacity-90"
                  )}
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-paper sm:inset-x-6 sm:bottom-6">
                  <span className="font-sans text-xl font-semibold tracking-[-0.02em] sm:text-display-s">
                    {contactCopy.photoLabel(word)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center border border-paper sm:h-7 sm:w-7",
                      selected && "bg-paper"
                    )}
                  >
                    {selected && <span className="h-2 w-2 bg-ink sm:h-2.5 sm:w-2.5" />}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (style === "switch") {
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

  if (style === "headlines") {
    return (
      <div role="radiogroup" aria-label={contactCopy.chooserLabel} className="flex flex-col items-start gap-2">
        {audiences.map((value) => {
          const selected = value === audience;
          return (
            <button
              key={value}
              {...option(value)}
              className={cn(
                "group flex items-center gap-5 text-left font-display text-display-l transition-colors duration-500 ease-expo-out",
                focusRing,
                selected ? "text-ink" : "text-ash/50 hover:text-ash"
              )}
            >
              {contactCopy.forms[value].title}
              <ArrowRight
                className={cn(
                  "h-[0.5em] w-[0.5em] shrink-0 rotate-90 transition duration-500 ease-expo-out",
                  selected ? "opacity-100" : "-translate-y-3 opacity-0"
                )}
              />
            </button>
          );
        })}
      </div>
    );
  }

  // "words": the two words, the chosen one solid and the other outlined.
  return (
    <div>
      <Eyebrow>{contactCopy.chooserLabel}</Eyebrow>
      <div
        role="radiogroup"
        aria-label={contactCopy.chooserLabel}
        className="mt-6 flex flex-row flex-wrap gap-x-8 gap-y-2 lg:flex-col"
      >
        {audiences.map((value) => {
          const selected = value === audience;
          return (
            <button
              key={value}
              {...option(value)}
              className={cn(
                "group flex items-center gap-4 text-left font-sans text-display-l font-semibold tracking-[-0.03em] transition-colors duration-500 ease-expo-out",
                focusRing,
                selected
                  ? "text-ink"
                  : "text-transparent [-webkit-text-stroke:1px_theme(colors.ink)] hover:text-ink/10"
              )}
            >
              {contactCopy.forms[value].tab}
              <ArrowRight
                className={cn(
                  "hidden h-[0.6em] w-[0.6em] shrink-0 transition duration-500 ease-expo-out lg:block",
                  selected ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
