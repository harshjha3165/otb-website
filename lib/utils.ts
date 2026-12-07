import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Tailwind-merge doesn't know our custom fontSize scale (tailwind.config.ts)
// and otherwise lumps bare `text-{word}` utilities like `text-display-xl`
// into the text-color conflict group, silently dropping them whenever a
// color class like `text-ink` appears in the same className string.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-menu",
        "text-field",
        "text-menu-email",
        "text-band",
        "text-display-xl",
        "text-display-l",
        "text-display-m",
        "text-display-s",
        "text-body-l",
        "text-body",
        "text-caption",
        "text-eyebrow",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
