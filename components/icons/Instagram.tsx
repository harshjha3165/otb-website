import { IconBase, type IconProps } from "./IconBase";

/** The Instagram camera glyph, drawn in the site's line style. */
export function Instagram(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 3.4c2.7-.2 5.4-.2 8.1 0 2.6.2 4.3 1.9 4.5 4.5.2 2.7.2 5.4 0 8.1-.2 2.6-1.9 4.3-4.5 4.5-2.7.2-5.4.2-8.1 0-2.6-.2-4.3-1.9-4.5-4.5-.2-2.7-.2-5.4 0-8.1.2-2.6 1.9-4.3 4.5-4.5Z" />
      <path d="M12 8.1c2.2-.1 3.9 1.6 3.9 3.9 0 2.2-1.7 3.9-3.9 3.9s-3.9-1.7-3.9-3.9c0-2.2 1.7-3.9 3.9-3.9Z" />
      <path d="M17.2 6.8h.01" strokeWidth={2.2} />
    </IconBase>
  );
}
