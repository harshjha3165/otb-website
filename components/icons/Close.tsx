import { IconBase, type IconProps } from "./IconBase";

export function Close(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5.5 5.5l13 13" />
      <path d="M18.5 5.5l-13 13" />
    </IconBase>
  );
}
