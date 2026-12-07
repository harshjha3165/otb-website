"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ArrowRight, Close } from "@/components/icons";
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
  const [helpOpen, setHelpOpen] = useState(false);
  const helpButtonRef = useRef<HTMLButtonElement>(null);
  const helpCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (helpOpen) helpCloseRef.current?.focus();
  }, [helpOpen]);

  const closeHelp = () => {
    setHelpOpen(false);
    helpButtonRef.current?.focus();
  };

  useEffect(() => {
    if (isUnlocked()) setHidden(true);
    else inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (stage === "welcome") buttonRef.current?.focus();
  }, [stage]);

  // The buttons move between the first line and the rest; if the one in
  // focus went away, put focus on Next.
  useEffect(() => {
    if (stage === "welcome" && document.activeElement === document.body) {
      buttonRef.current?.focus();
    }
  }, [line, stage]);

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

  const back = () => {
    setLine((n) => Math.max(0, n - 1));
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

  // The headline rises in, then the sentence under it.
  const rise = "animate-rise-in motion-reduce:animate-none";
  const after = (step: number) => ({ animationDelay: `${100 + step * 160}ms` });

  const nextButton = (
    <button
      ref={buttonRef}
      type="button"
      onClick={lastLine ? enter : () => setLine((n) => n + 1)}
      className="group inline-flex items-center gap-2.5 border border-paper bg-paper px-5 py-4 text-body font-medium tracking-[-0.01em] text-ink transition-colors duration-300 ease-expo-out hover:bg-transparent hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:px-8"
    >
      <span>{lastLine ? gateCopy.welcome.enter : gateCopy.welcome.next}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
    </button>
  );

  // Where they are: one short bar per line.
  const progress = (
    <div aria-hidden="true" className="flex shrink-0 gap-1.5 sm:gap-2">
      {lines.map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-px w-4 transition-colors duration-500 ease-expo-out sm:w-8",
            i <= line ? "bg-paper" : "bg-paper/20",
          )}
        />
      ))}
    </div>
  );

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
          {/* A fixed-height stage, so the button stays put whether a line
              is short, long or has a sentence under it. Re-keyed per line so
              each one rises in fresh. */}
          <div
            key={line}
            className="flex min-h-[21rem] flex-col sm:min-h-[18rem] items-center justify-center"
          >
            <h2
              id="access-gate-title"
              aria-live="polite"
              style={after(0)}
              className={cn(
                rise,
                "max-w-5xl font-display text-display-l leading-[0.95] tracking-[-0.02em] [text-wrap:balance]",
              )}
            >
              {lines[line]?.title}
            </h2>
            {lines[line]?.body && (
              <p
                style={after(1)}
                className={cn(
                  rise,
                  "mt-8 max-w-[46ch] text-body-l text-paper/70 [text-wrap:balance]",
                )}
              >
                {lines[line]?.body}
              </p>
            )}
          </div>

          {line === 0 ? (
            // First line: Next on its own, centred, with where they are below.
            <div className="mt-8 flex flex-col items-center gap-8">
              {nextButton}
              {progress}
            </div>
          ) : (
            // Later lines: Back on the left, Next on the right, where they
            // are between.
            <div className="mt-8 flex w-full max-w-lg items-center justify-between gap-3 px-2 sm:gap-4 sm:px-0">
              <div className="flex flex-1 justify-start">
                <button
                  type="button"
                  onClick={back}
                  className="group inline-flex items-center gap-2.5 border border-paper/30 px-5 py-4 text-body font-medium tracking-[-0.01em] text-paper transition-colors duration-300 ease-expo-out hover:border-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:px-8"
                >
                  <ArrowRight className="h-4 w-4 shrink-0 rotate-180 transition-transform duration-300 ease-expo-out group-hover:-translate-x-1" />
                  <span>{gateCopy.welcome.back}</span>
                </button>
              </div>
              {progress}
              <div className="flex flex-1 justify-end">{nextButton}</div>
            </div>
          )}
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

          <div
            onClick={(event) => event.stopPropagation()}
            className={cn(
              "flex justify-center pb-12 transition-opacity duration-500 ease-expo-out sm:pb-14",
              stage === "fading" && "opacity-0",
            )}
          >
            <button
              ref={helpButtonRef}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setHelpOpen(true)}
              className="text-caption text-paper/60 underline decoration-paper/25 underline-offset-[6px] transition-colors hover:text-paper hover:decoration-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {gateCopy.help.question}
            </button>
          </div>
        </>
      )}
      {helpOpen && (
        // The note, centred over the dimmed PIN screen. Its lines appear one
        // after another.
        <div
          onClick={(event) => {
            event.stopPropagation();
            closeHelp();
          }}
          className="absolute inset-0 z-10 flex animate-fade-up items-center justify-center bg-ink/75 px-6 backdrop-blur-md motion-reduce:animate-none"
        >
          <div
            id="access-gate-help"
            role="dialog"
            aria-modal="true"
            aria-labelledby="access-gate-help-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeHelp();
              // The close button is the only stop; keep focus in the note.
              if (event.key === "Tab") event.preventDefault();
            }}
            className="relative w-full max-w-md animate-rise-in border border-paper/15 bg-graphite px-8 pb-12 pt-14 text-center motion-reduce:animate-none sm:px-12"
          >
            <button
              ref={helpCloseRef}
              type="button"
              onClick={closeHelp}
              aria-label={gateCopy.help.close}
              className="absolute right-3 top-3 p-2 text-paper/50 transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-paper"
            >
              <Close className="h-4 w-4" />
            </button>
            <p
              style={after(1)}
              className={cn(
                rise,
                "text-eyebrow font-medium uppercase tracking-[0.32em] text-paper/50",
              )}
            >
              {gateCopy.help.question}
            </p>
            <h3
              id="access-gate-help-title"
              style={after(2)}
              className={cn(
                rise,
                "mt-5 font-display text-[2rem] leading-[1.05] tracking-[-0.01em] [text-wrap:balance]",
              )}
            >
              {gateCopy.help.title}
            </h3>
            <span
              aria-hidden="true"
              style={after(3)}
              className={cn(rise, "mx-auto mt-7 block h-px w-10 bg-paper/25")}
            />
            <p
              style={after(4)}
              className={cn(
                rise,
                "mt-7 text-caption text-paper/70 [text-wrap:pretty]",
              )}
            >
              {gateCopy.help.body}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
