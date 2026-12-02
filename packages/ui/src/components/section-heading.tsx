import { ReactNode } from "react";

const accentColors = {
  blue: "text-[#2463eb]",
  coral: "text-[#ff725c]",
  green: "text-[#4dbb8b]",
} as const;

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: keyof typeof accentColors;
  align?: "left" | "center-mobile";
  action?: ReactNode;
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  accent = "blue",
  align = "left",
  action,
  className,
}: SectionHeadingProps) => {
  return (
    <div
      className={[
        "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
        align === "center-mobile" ? "text-center lg:text-left" : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        <p
          className={[
            "mb-2 text-sm font-bold uppercase tracking-[0.18em]",
            accentColors[accent],
          ].join(" ")}
        >
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-[#18212b] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-lg leading-7 text-[#697784]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
