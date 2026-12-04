import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Section tone="paper" className="flex min-h-[70vh] items-center">
      <div className="max-w-2xl">
        <Eyebrow>404</Eyebrow>
        <TextReveal
          as="h1"
          text="This page didn't make the cut."
          emphasis="cut"
          delay={0.1}
          className="mt-5 font-display text-display-l text-ink"
        />
        <Reveal as="p" delay={0.3} className="mt-6 max-w-measure text-body-l text-ash">
          Whatever you were looking for isn&apos;t here. Head back to the
          homepage and start again from there.
        </Reveal>
        <Reveal delay={0.45} className="mt-10">
          <Button href="/">Back to home</Button>
        </Reveal>
      </div>
    </Section>
  );
}
