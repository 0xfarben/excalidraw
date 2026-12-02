import { ReactNode } from "react";

const variantStyles = {
  blue: "border-[#b9dbfa] bg-white/80 text-[#2463eb]",
  neutral: "border-[#dbe5ed] bg-white/80 text-[#4d5865]",
  amber: "border-[#f2b84b]/50 bg-[#fff9eb] text-[#b47b12]",
} as const;

interface BadgeProps {
  children: ReactNode;
  variant?: keyof typeof variantStyles;
  className?: string;
}

export const Badge = ({
  children,
  variant = "blue",
  className,
}: BadgeProps) => {
  return (
    <div
      className={[
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur-sm",
        variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
};
