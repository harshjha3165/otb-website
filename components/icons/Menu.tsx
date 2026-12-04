import { IconBase, type IconProps } from "./IconBase";

export function Menu(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 7.5h16" />
      <path d="M4 12h16" />
      <path d="M4 16.5h16" />
    </IconBase>
  );
}
