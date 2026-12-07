"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { Wordmark } from "@/components/icons/Wordmark";
import { menuCopy, navLinks, siteConfig } from "@/content/site";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MenuToggle } from "./MenuToggle";
import { MenuVideo, type MenuVideoName } from "./MenuVideo";

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};

/** Full-screen menu: a crowd walks past behind frosted glass, under large
 * centred links. Hovering a link blurs the others. Traps focus while open and
 * closes on Escape. */
export function SiteMenu({ open, onClose }: SiteMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Temporary: lets reviewers flip between menu videos. Remembered per browser.
  const [video, setVideo] = useState<MenuVideoName>("crowd");
  useEffect(() => {
    if (localStorage.getItem("otb-menu-video") === "cubes") setVideo("cubes");
  }, []);
  const pickVideo = (name: MenuVideoName) => {
    setVideo(name);
    localStorage.setItem("otb-menu-video", name);
  };
  const dark = video === "cubes";

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  const go = (href: string) => {
    if (href === pathname) window.scrollTo({ top: 0 });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          className={cn(
            "fixed inset-0 z-[60] flex flex-col",
            dark ? "bg-ink text-paper" : "bg-paper text-ink"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: dur.fast, ease }}
        >
          <MenuVideo name={video} />

          <Container className="relative z-10 grid h-20 shrink-0 grid-cols-[1fr_auto_1fr] items-center">
            <MenuToggle
              open
              label={menuCopy.close}
              onClick={onClose}
              buttonRef={closeRef}
              className="justify-self-start focus-visible:outline-current"
            />
            <Link
              href="/"
              onClick={() => go("/")}
              className="py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <span className="sr-only">{siteConfig.name}, home</span>
              <Wordmark className="h-4 w-auto" />
            </Link>
            <Link
              href="/contact"
              onClick={() => go("/contact")}
              className="group inline-flex items-center gap-2 justify-self-end py-2 text-caption font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              {menuCopy.talk}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
            </Link>
          </Container>

          {/* White text in difference mode reads near-black on the frosted glass and
              picks up the colours of whoever walks behind it. */}
          <nav
            aria-label="Site"
            className="relative z-10 flex flex-1 items-center justify-center text-paper mix-blend-difference"
          >
            <ul className="group/list flex flex-col items-center">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ y: 24, opacity: 0, filter: "blur(12px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: dur.slow, ease, delay: 0.05 + 0.07 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={() => go(link.href)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="block font-sans text-menu font-semibold transition-[filter] duration-[800ms] ease-quart-out hover:!blur-0 focus-visible:!blur-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper group-hover/list:blur-[6px] motion-reduce:transition-none"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 shrink-0 pb-10 text-center">
            <p className="font-display text-caption italic">
              {menuCopy.contactPrompt}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block border-b border-current pb-0.5 text-menu-email transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              {siteConfig.email}
            </a>
          </div>

          {/* Temporary switch for comparing menu videos. */}
          <div
            role="group"
            aria-label={menuCopy.videoTest.label}
            className="absolute right-4 top-20 z-10 flex items-center gap-1 text-[0.6875rem] sm:bottom-4 sm:top-auto font-medium uppercase tracking-[0.12em]"
          >
            <span className="mr-2 opacity-60">{menuCopy.videoTest.label}</span>
            {(["crowd", "cubes"] as const).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={video === name}
                onClick={() => pickVideo(name)}
                className={cn(
                  "border border-current px-2 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                  video === name ? (dark ? "bg-paper text-ink" : "bg-ink text-paper") : "opacity-70 hover:opacity-100"
                )}
              >
                {menuCopy.videoTest[name]}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
