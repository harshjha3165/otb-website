import { IconBase, type IconProps } from "./IconBase";

export function Magnifier(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="10.3" cy="10.3" r="6.3" />
      <path d="M15.1 15.4l5.1 5.1" />
    </IconBase>
  );
}
