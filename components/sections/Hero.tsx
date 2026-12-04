import { otbMarkerStrokes, otbMarkerViewBox } from "@/components/icons/otbMarker";
import { Wordmark } from "@/components/icons/Wordmark";
import { DrawSurface, MarkerDraw } from "@/components/motion";
import { Button } from "@/components/ui";

type HeroProps = {
  /** The brand name, read by screen readers in place of the logo. */
  title: string;
  ctaLabel: string;
  ctaHref: string;
};

export function Hero({ title, ctaLabel, ctaHref }: HeroProps) {
  return (
    <DrawSurface className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-paper text-ink">
      <div className="relative flex h-[75vw] items-center justify-center md:h-auto md:flex-1 md:py-12">
        <MarkerDraw
          strokes={otbMarkerStrokes}
          viewBox={otbMarkerViewBox}
          className="pointer-events-none absolute left-[4%] top-[10%] h-[80%] w-[92%] text-marker md:left-[10%] md:w-[80%]"
        />
        <h1 className="pointer-events-none relative w-[88%] max-w-[1600px]">
          <span className="sr-only">{title}</span>
          <Wordmark className="block h-auto w-full" />
        </h1>
      </div>

      <div className="relative flex justify-center pt-10 md:pb-[12svh] md:pt-0">
        <Button href={ctaHref}>{ctaLabel}</Button>
      </div>
    </DrawSurface>
  );
}
