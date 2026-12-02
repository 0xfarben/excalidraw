import { ReactNode } from "react";

export interface FooterLink {
  label: string;
  href: string;
  icon?: ReactNode;
}

interface FooterProps {
  id?: string;
  logo: ReactNode;
  tagline: string;
  links: FooterLink[];
}

export const Footer = ({ id, logo, tagline, links }: FooterProps) => {
  return (
    <footer
      id={id}
      className="relative z-10 flex flex-col items-center justify-between gap-5 border-t border-[#e7edf2] px-6 py-7 text-sm text-[#697784] sm:flex-row sm:px-10 lg:px-16"
    >
      {logo}
      <p>{tagline}</p>
      <div className="flex items-center gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2463eb]"
          >
            {link.icon}
            {!link.icon && link.label}
          </a>
        ))}
      </div>
    </footer>
  );
};
