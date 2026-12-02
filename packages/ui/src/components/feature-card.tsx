import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard = ({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) => {
  return (
    <div
      className={[
        "group rounded-2xl border border-[#e3ebf1] bg-[#fbfdff] p-6 transition-all hover:-translate-y-1 hover:border-[#b9d7f5] hover:shadow-[0_12px_30px_rgba(45,105,160,0.1)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mb-7 grid h-11 w-11 place-items-center rounded-xl bg-[#e7f2ff] text-[#2463eb] transition-colors group-hover:bg-[#2463eb] group-hover:text-white">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[#18212b]">{title}</h3>
      <p className="text-sm leading-6 text-[#5f6b77]">{description}</p>
    </div>
  );
};
