type WordBandProps = {
  words: string[];
};

/** Times the words repeat in each half of the loop, enough to fill wide screens. */
const REPEATS = 3;

function Half({ words }: { words: string[] }) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: REPEATS }, () => words)
        .flat()
        .map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap font-display text-band text-ink">
              {word}
            </span>
            <span className="mx-6 h-1.5 w-1.5 shrink-0 bg-ink md:mx-11" />
          </span>
        ))}
    </div>
  );
}

/** A band of large words drifting steadily from left to right. Sits still under
 * reduced motion. */
export function WordBand({ words }: WordBandProps) {
  return (
    <div className="overflow-hidden border-y border-hairline bg-paper py-6">
      <p className="sr-only">{words.join(", ")}</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-band-right motion-reduce:animate-none"
      >
        <Half words={words} />
        <Half words={words} />
      </div>
    </div>
  );
}
