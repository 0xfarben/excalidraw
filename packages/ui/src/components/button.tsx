"use client";

import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2463eb] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variantStyles = {
  primary:
    "bg-[#2463eb] text-white shadow-[0_5px_0_#1649bd] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1649bd] active:translate-y-0.5 active:shadow-[0_2px_0_#1649bd]",
  secondary:
    "border border-[#cddae5] bg-white/70 text-[#35414e] hover:border-[#2463eb] hover:text-[#2463eb]",
  ghost:
    "bg-transparent text-[#35414e] hover:bg-slate-100 hover:text-[#2463eb]",
  danger:
    "bg-red-600 text-white shadow-[0_5px_0_#991b1b] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#991b1b] active:translate-y-0.5 active:shadow-[0_2px_0_#991b1b]",
} as const;

const sizeStyles = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
} as const;

// basic prop
type BaseProps = {
  children: ReactNode;
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  className?: string;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
};

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) => {

  const combinedClasses = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].filter(Boolean).join(" ");

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={combinedClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
