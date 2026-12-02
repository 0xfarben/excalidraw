import { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverable?: boolean;
}

export const Card = ({
  children,
  hoverable = false,
  className,
  ...props
}: CardProps) => {
  return (
    <div
      className={[
        "group rounded-2xl border border-[#e3ebf1] bg-[#fbfdff] p-6 transition-all",
        hoverable &&
          "hover:-translate-y-1 hover:border-[#b9d7f5] hover:shadow-[0_12px_30px_rgba(45,105,160,0.1)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
};
