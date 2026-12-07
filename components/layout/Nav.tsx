"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Wordmark } from "@/components/icons/Wordmark";
import { menuCopy, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MenuToggle } from "./MenuToggle";
import { SiteMenu } from "./SiteMenu";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [pastEntry, setPastEntry] = useState(false);
  const [onDark, setOnDark] = useState(false);

  // The home page opens full screen, so the bar stays out of the way until the
  // visitor scrolls beyond the entry screen.
  const isHome = pathname === "/";

  useEffect(() => {
    const update = () => {
      setPastEntry(window.scrollY > window.innerHeight * 0.6);
      // The bar turns light-on-dark while a dark section sits beneath it.
      const middle = 40; // half the bar's height
      setOnDark(
        Array.from(document.querySelectorAll('[data-nav-theme="dark"]')).some(
          (section) => {
            const { top, bottom } = section.getBoundingClientRect();
            return top <= middle && bottom > middle;
          }
        )
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const focusRing = onDark ? "focus-visible:outline-paper" : "focus-visible:outline-ink";

  return (
    // SiteMenu is a sibling of the header on purpose: the header's backdrop
    // blur would otherwise become the containing block for its fixed overlay.
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 ease-expo-out focus-within:translate-y-0",
          onDark ? "text-paper" : "text-ink",
          isHome && !pastEntry && "-translate-y-full"
        )}
      >
        {/* Frosted glass that fades out downward instead of ending in a hard edge. */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-28 backdrop-blur-md transition-colors duration-500 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]",
            onDark ? "bg-ink/40" : "bg-paper/50"
          )}
        />

        <Container
          as="nav"
          aria-label="Primary"
          className="relative grid h-20 grid-cols-[1fr_auto_1fr] items-center"
        >
          <MenuToggle
            open={open}
            label={menuCopy.open}
            onClick={() => setOpen(true)}
            className={cn("justify-self-start", focusRing)}
          />
          <Link
            href="/"
            aria-label={`${siteConfig.name}, home`}
            className={cn(
              "py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
              focusRing
            )}
          >
            <Wordmark className="h-4 w-auto" />
          </Link>
        </Container>
      </header>

      {/* Holds the page clear of the fixed bar everywhere except the full-screen home entry. */}
      {!isHome && <div aria-hidden="true" className="h-20" />}

      <SiteMenu open={open} onClose={close} />
    </>
  );
}
