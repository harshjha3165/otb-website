import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "@/components/icons";
import { Magnetic } from "@/components/motion";
import { cn } from "@/lib/utils";

const variantStyles = {
  primary:
    "border-ink bg-ink text-paper hover:bg-transparent hover:text-ink",
  secondary:
    "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
  inverse:
    "border-paper bg-paper text-ink hover:bg-transparent hover:text-paper",
  // For dark sections: plain white text that gains its box on hover or focus.
  reveal:
    "border-transparent bg-transparent text-paper hover:border-paper hover:bg-paper hover:text-ink focus-visible:border-paper focus-visible:bg-paper focus-visible:text-ink focus-visible:outline-paper",
} as const;

type Variant = keyof typeof variantStyles;

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseStyles =
  "group inline-flex items-center gap-2.5 border px-7 py-3.5 text-body font-medium tracking-[-0.01em] transition-colors duration-300 ease-expo-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Button({
  children,
  variant = "primary",
  icon = true,
  className,
  href,
  ...props
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
      )}
    </>
  );

  const classes = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <Magnetic>
        <Link
          href={href}
          className={classes}
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      </Magnetic>
    );
  }

  return (
    <Magnetic>
      <button
        className={classes}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    </Magnetic>
  );
}
