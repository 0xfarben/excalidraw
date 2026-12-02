// apps/web/src/app/page.tsx
import {
  ArrowRight,
  Check,
  Cloud,
  Code2,
  Menu,
  MousePointer2,
  Pencil,
  Play,
  Sparkles,
  Users,
  WandSparkles,
  X,
} from "lucide-react";

import { Badge } from "@repo/ui/components/badge";
import { BrandLogo } from "@repo/ui/components/brand-logo";
import { Button } from "@repo/ui/components/button";
import { Checklist } from "@repo/ui/components/checklist";
import { FeatureCard } from "@repo/ui/components/feature-card";
import { Footer } from "@repo/ui/components/footer";
import { Navbar } from "@repo/ui/components/navbar";
import { SectionHeading } from "@repo/ui/components/section-heading";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "About us", href: "#about" },
];

const doodles = [
  {
    className: "left-[10%] top-[18%] -rotate-12",
    color: "text-[#ff725c]",
    icon: Pencil,
  },
  {
    className: "right-[12%] top-[22%] rotate-12",
    color: "text-[#2f80ed]",
    icon: Sparkles,
  },
  {
    className: "left-[17%] bottom-[19%] rotate-6",
    color: "text-[#f2b84b]",
    icon: MousePointer2,
  },
  {
    className: "right-[19%] bottom-[16%] -rotate-6",
    color: "text-[#4dbb8b]",
    icon: WandSparkles,
  },
];

const features = [
  {
    icon: Pencil,
    title: "Draw freely",
    text: "A canvas that feels as natural as pen and paper.",
  },
  {
    icon: Users,
    title: "Think together",
    text: "Invite your team and turn rough ideas into shared plans.",
  },
  {
    icon: Cloud,
    title: "Never lose a thought",
    text: "Your boards stay synced and ready wherever you are.",
  },
];

const templateHighlights = ["Infinite canvas", "Smart shortcuts"];

const footerLinks = [
  { label: "GitHub", href: "#github" },
  { label: "About", href: "#about" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#fffefa] text-[#18212b]">
      {/* Sticky Top Navbar */}
      <Navbar
        logo={
          <BrandLogo
            name="sketchly"
            icon={<Pencil className="h-4 w-4" strokeWidth={2.5} />}
          />
        }
        links={navLinks}
        menuIcon={<Menu className="h-5 w-5" />}
        closeIcon={<X className="h-5 w-5" />}
        actions={
          <>
            <Button
              href="#signin"
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Sign in
            </Button>
            <Button id="editor" href="#features" variant="primary" size="sm">
              Open editor <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      {/* Hero Section */}
      <section
        id="top"
        className="relative z-10 mx-auto flex min-h-[610px] max-w-5xl flex-col items-center px-5 pb-20 pt-12 text-center sm:px-6 sm:pt-14 lg:pt-16"
      >
        <Badge className="mb-7">
          <Sparkles className="h-3.5 w-3.5" /> A calmer way to create
        </Badge>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[84px]">
          Make space for{" "}
          <span className="relative inline-block text-[#2463eb]">
            big ideas
            <svg
              className="absolute -bottom-3 left-0 h-3 w-full"
              viewBox="0 0 300 15"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 10C74 2 196 3 296 8"
                stroke="#f2b84b"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          .
        </h1>

        <p className="mt-7 max-w-xl text-base leading-7 text-[#5f6b77] sm:text-lg">
          Sketch, plan, and explain anything with a simple canvas that keeps
          your thoughts moving.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="#features" variant="primary">
            Start drawing for free <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="#how-it-works" variant="secondary">
            <Play className="h-4 w-4 fill-current" /> See how it works
          </Button>
        </div>

        {/* Floating Decorative Doodles */}
        {doodles.map(({ className, color, icon: Icon }) => (
          <div
            key={className}
            className={`absolute hidden items-center justify-center sm:flex ${className} ${color}`}
          >
            <Icon className="h-7 w-7" strokeWidth={1.8} />
            <span className="absolute -bottom-4 h-1.5 w-8 rounded-full bg-current opacity-40" />
          </div>
        ))}

        {/* Hero Canvas Wireframe Illustration */}
        <div className="relative mt-20 h-36 w-full max-w-3xl sm:mt-24">
          <div className="absolute inset-x-[8%] top-5 h-24 rounded-[50%] border-2 border-dashed border-[#aac9e4] opacity-80" />
          <div className="absolute left-[14%] top-0 -rotate-6 rounded-xl border-2 border-[#2463eb] bg-white px-5 py-3 text-left shadow-[4px_4px_0_#2463eb]">
            <div className="mb-1 h-2 w-12 rounded bg-[#d7e8ff]" />
            <div className="h-2 w-20 rounded bg-[#eef4fa]" />
          </div>
          <div className="absolute right-[12%] top-8 rotate-6 rounded-xl border-2 border-[#ff725c] bg-white px-5 py-3 text-left shadow-[4px_4px_0_#ff725c]">
            <div className="mb-1 h-2 w-16 rounded bg-[#ffe0d9]" />
            <div className="h-2 w-10 rounded bg-[#fff0ed]" />
          </div>
          <div className="absolute left-1/2 top-12 h-10 w-10 -translate-x-1/2 rotate-45 rounded-lg border-2 border-[#f2b84b] bg-white shadow-[3px_3px_0_#f2b84b]" />
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="relative z-10 border-t border-[#e7edf2] bg-white/75 px-6 py-16 sm:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            className="mb-10"
            eyebrow="Your ideas, unboxed"
            title="Everything you need to think out loud."
            action={
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2463eb]"
              >
                Explore the canvas <ArrowRight className="h-4 w-4" />
              </a>
            }
          />

          <div className="grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <FeatureCard
                key={title}
                icon={<Icon className="h-5 w-5" />}
                title={title}
                description={text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Templates / How It Works Section */}
      <section
        id="templates"
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-16 text-center sm:px-10 lg:flex-row lg:px-16 lg:text-left"
      >
        <div className="flex-1">
          <SectionHeading
            accent="coral"
            align="center-mobile"
            eyebrow="Start anywhere"
            title="From a tiny sketch to a clear direction."
            description="Use a blank canvas or pick a starting point. Sketchly stays out of the way, so the thinking stays yours."
          />

          <Checklist
            className="mt-6"
            items={templateHighlights}
            icon={<Check className="h-4 w-4" />}
          />
        </div>

        <div
          id="how-it-works"
          className="relative flex h-52 w-full max-w-md items-center justify-center overflow-hidden rounded-2xl border border-[#dae7f1] bg-[#edf7ff]"
        >
          <div className="absolute h-44 w-64 rotate-[-7deg] rounded-2xl border-2 border-[#2463eb] bg-white shadow-[7px_7px_0_#b9dbfa]" />
          <div className="relative rotate-[-7deg] text-center">
            <Code2 className="mx-auto mb-2 h-8 w-8 text-[#2463eb]" />
            <p className="font-mono text-sm font-bold text-[#35414e]">
              ideas → clarity
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer
        id="about"
        logo={
          <BrandLogo
            name="sketchly"
            size="sm"
            icon={<Pencil className="h-3.5 w-3.5" />}
          />
        }
        tagline="Made for ideas that are still becoming."
        links={footerLinks}
      />
    </main>
  );
}
