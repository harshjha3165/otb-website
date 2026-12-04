import Link from "next/link";
import { Reveal } from "@/components/motion";
import { TextReveal } from "@/components/motion/TextReveal";
import { footerLinks, siteConfig } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="py-section-y">
        <TextReveal
          as="h2"
          text={siteConfig.closingLine}
          className="max-w-3xl font-display text-display-m text-paper"
        />

        <Reveal delay={0.2} className="mt-10">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-block border-b border-paper/40 pb-1 text-body-l text-paper transition-colors hover:border-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            {siteConfig.email}
          </a>
        </Reveal>

        <div className="mt-20 flex flex-col gap-12 border-t border-graphite pt-10 md:flex-row md:items-end md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-caption text-ash transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-caption text-ash md:items-end">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {siteConfig.instagramHandle}
            </a>
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
