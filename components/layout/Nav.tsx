"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "@/components/icons";
import { navLinks, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    // MobileMenu is rendered outside this header on purpose: the header's
    // backdrop-blur establishes a new containing block for fixed-position
    // descendants, which would confine MobileMenu's `fixed inset-0` to the
    // header's own (80px) box instead of the viewport.
    <>
      <header className="sticky top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur">
        <Container
          as="nav"
          aria-label="Primary"
          className="flex h-20 items-center justify-between"
        >
          <Link
            href="/"
            className="font-display text-xl text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            {siteConfig.shortName}
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-eyebrow font-medium uppercase text-ash transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                      isActive && "text-ink"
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
            className="flex h-10 w-10 items-center justify-center text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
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
