import { IconBase, type IconProps } from "./IconBase";

export function BarChart(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.5 20.6h17" />
      <path d="M7 20.1v-6.2" />
      <path d="M12 20.1V5.9" />
      <path d="M17 20.1v-9.4" />
    </IconBase>
  );
}
