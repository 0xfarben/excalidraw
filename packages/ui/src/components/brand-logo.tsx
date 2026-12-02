import { ReactNode } from "react";

interface BrandLogoProps {
  name: string;
  icon: ReactNode;
  href?: string;
  size?: "sm" | "md";
  onClick?: () => void;
  className?: string;
}

export const BrandLogo = ({
  name,
  icon,
  href = "#top",
  size = "md",
  onClick,
  className,
}: BrandLogoProps) => {
  const isSmall = size === "sm";

  return (
    <a
      href={href}
      onClick={onClick}
      className={[
        "inline-flex items-center gap-2 font-bold tracking-tight text-[#18212b]",
        isSmall ? "text-base" : "text-lg sm:text-xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "grid place-items-center bg-[#2463eb] text-white",
          isSmall ? "h-6 w-6 rounded-md" : "h-8 w-8 rounded-lg shadow-sm",
        ].join(" ")}
      >
        {icon}
      </span>
      {name}
    </a>
  );
};
