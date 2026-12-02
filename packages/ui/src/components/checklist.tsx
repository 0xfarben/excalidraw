import { ReactNode } from "react";

interface ChecklistProps {
  items: string[];
  icon: ReactNode;
  className?: string;
}

export const Checklist = ({ items, icon, className }: ChecklistProps) => {
  return (
    <ul
      className={[
        "flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-semibold text-[#35414e] lg:justify-start",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2">
          <span className="text-[#4dbb8b]">{icon}</span>
          {item}
        </li>
      ))}
    </ul>
  );
};
