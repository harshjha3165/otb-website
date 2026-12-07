"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ArrowRight } from "@/components/icons";
import { Wordmark } from "@/components/icons/Wordmark";
import { gateCopy, siteConfig } from "@/content/site";
import { ACCESS_PIN, isUnlocked, unlock } from "@/lib/access";
import { cn } from "@/lib/utils";

const LENGTH = ACCESS_PIN.length;

type Status = "idle" | "wrong" | "right";

/** pin: asking for the PIN. fading: PIN view going. welcome: welcome view. */
type Stage = "pin" | "fading" | "welcome";

/**
 * A black screen in front of the site that opens with a four-digit PIN,
 * shows a short welcome a line at a time, then lifts away like a curtain. Visitors who entered
 * the PIN recently never see it (see lib/access.ts). One real input sits over
 * the four boxes, so typing, pasting, deleting and phone number pads all work
 * as normal.
 */
export function AccessGate() {
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [stage, setStage] = useState<Stage>("pin");
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [line, setLine] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isUnlocked()) setHidden(true);
    else inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (stage === "welcome") buttonRef.current?.focus();
  }, [stage]);

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (status === "right") return;
    const digits = event.target.value.replace(/\D/g, "").slice(0, LENGTH);
    setPin(digits);
    setStatus("idle");
    if (digits.length < LENGTH) return;

    // A moment for the last box to fill before the answer.
    window.setTimeout(() => {
      if (digits === ACCESS_PIN) {
        setStatus("right");
        const reduced = reducedMotion();
        // The boxes fill white, the PIN view fades, the welcome rises in.
        window.setTimeout(
          () => {
            setStage("fading");
            window.setTimeout(() => setStage("welcome"), reduced ? 0 : 500);
          },
          reduced ? 0 : 750,
        );
      } else {
        setStatus("wrong");
        setAttempt((n) => n + 1);
        window.setTimeout(() => setPin(""), 450);
      }
    }, 180);
  };

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    unlock();
    window.setTimeout(() => setHidden(true), reducedMotion() ? 0 : 1100);
  };

  if (hidden) return null;

  const lines = gateCopy.welcome.lines;
  const lastLine = line === lines.length - 1;

  // The eyebrow rises in first, then the first line; later lines follow
  // each click.
  const rise = "animate-rise-in motion-reduce:animate-none";
  const after = (step: number) => ({ animationDelay: `${100 + step * 160}ms` });

  return (
    <div
      id="access-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-gate-title"
      data-leaving={leaving ? "" : undefined}
      data-lenis-prevent
      onClick={() => {
        if (stage === "pin") inputRef.current?.focus();
      }}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col bg-ink text-paper transition-transform duration-[1100ms] ease-expo-out motion-reduce:transition-none",
        leaving && "-translate-y-full",
      )}
    >
      {/* A fine frame just inside the screen edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-paper/10 sm:inset-5"
      />

      <div className="flex justify-center pt-12 sm:pt-14">
        <Wordmark className="h-4 w-auto" />
        <span className="sr-only">{siteConfig.name}</span>
      </div>

      {stage === "welcome" ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p
            style={after(0)}
            className={cn(
              rise,
              "text-eyebrow font-medium uppercase tracking-[0.32em] text-paper/60",
            )}
          >
            {gateCopy.welcome.eyebrow}
          </p>
          {/* Re-keyed per line so each one rises in fresh. */}
          <h2
            key={line}
            id="access-gate-title"
            aria-live="polite"
            style={after(line === 0 ? 1 : 0)}
            className={cn(
              rise,
              // Room for three lines, so the button doesn't jump between
              // lines of different length.
              "mt-6 flex min-h-[3em] max-w-5xl items-center justify-center font-display text-display-l leading-[0.95] tracking-[-0.02em]",
            )}
          >
            <span className="[text-wrap:balance]">{lines[line]}</span>
          </h2>

          <div className="mt-10 flex flex-col items-center gap-8">
            <button
              ref={buttonRef}
              type="button"
              onClick={lastLine ? enter : () => setLine((n) => n + 1)}
              className="group inline-flex items-center gap-2.5 border border-paper bg-paper px-9 py-4 text-body font-medium tracking-[-0.01em] text-ink transition-colors duration-300 ease-expo-out hover:bg-transparent hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              <span>
                {lastLine ? gateCopy.welcome.enter : gateCopy.welcome.next}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
            </button>

            {/* Where they are: one short bar per line. */}
            <div aria-hidden="true" className="flex gap-2">
              {lines.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-px w-8 transition-colors duration-500 ease-expo-out",
                    i <= line ? "bg-paper" : "bg-paper/20",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div
            className={cn(
              "flex flex-1 flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ease-expo-out motion-reduce:transition-none",
              stage === "fading" && "opacity-0",
            )}
          >
            <p className="text-eyebrow font-medium uppercase tracking-[0.32em] text-paper/60">
              {gateCopy.eyebrow}
            </p>
            <h2
              id="access-gate-title"
              className="mt-6 font-display text-display-l"
            >
              {gateCopy.title}
            </h2>

            <div className="relative mt-14">
              {/* Re-keyed on each wrong try so the shake plays again. The
                  input stays outside it, so it keeps focus. */}
              <div
                key={attempt}
                className={cn(
                  "flex gap-3 sm:gap-4",
                  status === "wrong" &&
                    "animate-shake motion-reduce:animate-none",
                )}
              >
                {Array.from({ length: LENGTH }, (_, i) => {
                  const filled = i < pin.length;
                  const current =
                    focused && status === "idle" && i === pin.length;
                  return (
                    <span
                      key={i}
                      aria-hidden="true"
                      className={cn(
                        "relative flex h-20 w-16 items-center justify-center border transition-colors duration-500 ease-expo-out sm:h-24 sm:w-[4.5rem]",
                        status === "right"
                          ? "border-paper bg-paper"
                          : current || filled
                            ? "border-paper/70"
                            : "border-paper/20",
                      )}
                      style={
                        status === "right"
                          ? { transitionDelay: `${i * 70}ms` }
                          : undefined
                      }
                    >
                      {filled && status !== "right" && (
                        <span className="h-2.5 w-2.5 bg-paper" />
                      )}
                      {current && (
                        <span className="h-8 w-px animate-pulse bg-paper motion-reduce:animate-none" />
                      )}
                    </span>
                  );
                })}
              </div>

              {/* The real input, invisible, over the boxes. */}
              <input
                ref={inputRef}
                value={pin}
                onChange={onChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={LENGTH}
                aria-label={gateCopy.label}
                aria-invalid={status === "wrong" || undefined}
                aria-describedby="access-gate-message"
                className="absolute inset-0 h-full w-full cursor-pointer bg-transparent text-transparent caret-transparent opacity-0"
              />
            </div>

            <p
              id="access-gate-message"
              aria-live="polite"
              className="mt-8 min-h-[1.5em] text-caption text-paper/70"
            >
              {status === "wrong" ? gateCopy.error : ""}
            </p>
          </div>

          <p
            className={cn(
              "pb-12 text-center text-caption text-paper/50 transition-opacity duration-500 ease-expo-out sm:pb-14",
              stage === "fading" && "opacity-0",
            )}
          >
            {gateCopy.help}{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={(event) => event.stopPropagation()}
              className="text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {siteConfig.email}
            </a>
          </p>
        </>
      )}
    </div>
  );
}
