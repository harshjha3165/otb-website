import { Reveal } from "@/components/motion";
import { siteConfig } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer data-nav-theme="dark" className="bg-ink text-paper">
      <Container className="py-16">
        <Reveal>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-block border-b border-paper/40 pb-1 text-body-l text-paper transition-colors hover:border-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            {siteConfig.email}
          </a>
        </Reveal>

        <div className="mt-12 flex flex-col gap-12 border-t border-graphite pt-10 md:flex-row md:items-end md:justify-end">
          <div className="flex flex-col gap-3 text-caption text-paper/70 md:items-end">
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
