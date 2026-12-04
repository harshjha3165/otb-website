import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Reveal, TextReveal } from "@/components/motion";
import { Eyebrow } from "@/components/ui";

export type SectionIntroProps = {
  label: string;
  title: string;
  emphasis?: string;
  linkLabel?: string;
  linkHref?: string;
};

/** The editorial opening shared by the home sections: a small label on the
 * left, a large statement and a text link on the right. */
export function SectionIntro({
  label,
  title,
  emphasis,
  linkLabel,
  linkHref,
}: SectionIntroProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
      <Eyebrow className="self-start text-ink lg:col-span-3 lg:pt-4">
        {label}
      </Eyebrow>

      <div className="lg:col-span-8 lg:col-start-4">
        <TextReveal
          as="h2"
          text={title}
          emphasis={emphasis}
          className="max-w-4xl font-sans text-display-m font-semibold text-ink"
        />
        {linkHref && linkLabel && (
          <Reveal delay={0.4} className="mt-12">
            <Link
              href={linkHref}
              className="group inline-flex items-center gap-3 py-2 text-eyebrow font-semibold uppercase text-ink"
            >
              {linkLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
      </div>
    </div>
  );
}
