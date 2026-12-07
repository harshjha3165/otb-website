import { Section } from "@/components/layout";
import { SectionIntro, type SectionIntroProps } from "./SectionIntro";

type HeroStatementProps = SectionIntroProps & { className?: string };

export function HeroStatement({ className, ...intro }: HeroStatementProps) {
  return (
    <Section className={className} tone={intro.dark ? "ink" : "paper"}>
      <SectionIntro {...intro} />
    </Section>
  );
}
