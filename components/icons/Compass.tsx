import { IconBase, type IconProps } from "./IconBase";

export function Compass(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M14.9 9.1L13 13l-3.9 1.9L11 11l3.9-1.9Z" />
    </IconBase>
  );
}
