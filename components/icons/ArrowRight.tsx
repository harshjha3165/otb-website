import { IconBase, type IconProps } from "./IconBase";

export function ArrowRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 12h16" />
      <path d="M14 6l6 6-6 6" />
    </IconBase>
  );
}
