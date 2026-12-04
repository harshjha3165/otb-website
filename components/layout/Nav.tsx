"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "@/components/icons";
import { Wordmark } from "@/components/icons/Wordmark";
import { navLinks, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pastEntry, setPastEntry] = useState(false);

  // The home page opens full screen, so the bar stays out of the way until the
  // visitor scrolls beyond the entry screen.
  const isHome = pathname === "/";
  useEffect(() => {
    if (!isHome) return;
    const update = () => setPastEntry(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  // The bar turns black while a dark section sits beneath it, so the two blend.
  const [onDark, setOnDark] = useState(false);
  useEffect(() => {
    const update = () => {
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

  const linkFocus = onDark
    ? "focus-visible:outline-paper"
    : "focus-visible:outline-ink";

  return (
    // MobileMenu is rendered outside this header on purpose: the header's
    // backdrop-blur establishes a new containing block for fixed-position
    // descendants, which would confine MobileMenu's `fixed inset-0` to the
    // header's own (80px) box instead of the viewport.
    <>
      <header
        className={cn(
          "top-0 z-50 border-b backdrop-blur transition-[transform,background-color,border-color] duration-500 ease-expo-out",
          onDark ? "border-ink bg-ink" : "border-hairline bg-paper/90",
          isHome ? "fixed inset-x-0 focus-within:translate-y-0" : "sticky",
          isHome && !pastEntry && "-translate-y-full"
        )}
      >
        <Container
          as="nav"
          aria-label="Primary"
          className="flex h-20 items-center justify-between"
        >
          <Link
            href="/"
            aria-label={`${siteConfig.name}, home`}
            className={cn(
              "shrink-0 py-2 transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
              onDark ? "text-paper" : "text-ink",
              linkFocus
            )}
          >
            <Wordmark className="h-4 w-auto" />
          </Link>

          <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-eyebrow font-medium uppercase transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
                      onDark
                        ? "text-paper hover:text-hairline"
                        : "text-ash hover:text-ink",
                      !onDark && isActive && "text-ink",
                      linkFocus
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "flex h-10 w-10 items-center justify-center transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden",
              onDark ? "text-paper" : "text-ink",
              linkFocus
            )}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>
        </Container>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
