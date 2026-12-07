import { IconBase, type IconProps } from "./IconBase";

/** Two arrows passing each other: switch between two options. */
export function Swap(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 19.5V5" />
      <path d="M4.5 8.5 8 4.8l3.4 3.8" />
      <path d="M16 4.5V19" />
      <path d="M12.6 15.4 16 19.2l3.5-3.7" />
    </IconBase>
  );
}
