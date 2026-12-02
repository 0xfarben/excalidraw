'use client';
import { Button } from "@repo/ui/components/button";

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Cloud,
  Code2,
  // Github,
  Menu,
  MousePointer2,
  Pencil,
  Play,
  Sparkles,
  Users,
  WandSparkles,
  X,
} from 'lucide-react';

const doodles = [
  { className: 'left-[10%] top-[18%] -rotate-12', color: 'text-[#ff725c]', icon: Pencil },
  { className: 'right-[12%] top-[22%] rotate-12', color: 'text-[#2f80ed]', icon: Sparkles },
  { className: 'left-[17%] bottom-[19%] rotate-6', color: 'text-[#f2b84b]', icon: MousePointer2 },
  { className: 'right-[19%] bottom-[16%] -rotate-6', color: 'text-[#4dbb8b]', icon: WandSparkles },
];

const features = [
  { icon: Pencil, title: 'Draw freely', text: 'A canvas that feels as natural as pen and paper.' },
  { icon: Users, title: 'Think together', text: 'Invite your team and turn rough ideas into shared plans.' },
  { icon: Cloud, title: 'Never lose a thought', text: 'Your boards stay synced and ready wherever you are.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#fffefa] text-[#18212b]">
        <header className="sticky top-0 z-50 mx-auto flex w-[calc(100%-2rem)] max-w-[1408px] items-center justify-between rounded-2xl border border-[#dbe5ed]/80 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(43,104,157,0.12)] sm:w-[calc(100%-3rem)] sm:px-7 sm:py-4 lg:w-[calc(100%-4rem)] lg:px-10">
          <a href="#top" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-xl">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#2463eb] text-white shadow-sm">
              <Pencil className="h-4 w-4" strokeWidth={2.5} />
            </span>
            sketchly
          </a>
          <nav className="hidden items-center gap-9 text-sm font-medium text-[#4d5865] md:flex">
            <a className="transition-colors hover:text-[#2463eb]" href="#features">Features</a>
            <a className="transition-colors hover:text-[#2463eb]" href="#templates">Templates</a>
            <a className="transition-colors hover:text-[#2463eb]" href="#about">About us</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">

            <a href="#signin" className="hidden text-sm font-semibold text-[#4d5865] transition-colors hover:text-[#2463eb] sm:inline-flex">Sign in</a>

            {/* <a href="#editor" className="inline-flex items-center gap-2 rounded-lg bg-[#2463eb] px-3 py-2.5 text-xs font-semibold text-white shadow-[0_4px_0_#1649bd] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_0_#1649bd] active:translate-y-0 active:shadow-[0_2px_0_#1649bd] sm:px-4 sm:text-sm">Open editor <ArrowRight className="h-4 w-4" /></a> */}

            {/* <Button href="#how-it-works" variant="secondary">
              <Play className="h-4 w-4 fill-current" /> See how it works
            </Button> */}

             <Button id="editor" href="#features" variant="primary">
              Open editor <ArrowRight className="h-4 w-4" />
            </Button>


            <button aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="rounded-lg border border-[#dbe5ed] p-2 text-[#4d5865] transition-colors hover:border-[#2463eb] hover:text-[#2463eb] md:hidden">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
          {menuOpen && <nav className="absolute left-0 right-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-2xl border border-[#dbe5ed] bg-white p-3 text-sm font-semibold text-[#4d5865] shadow-[0_12px_30px_rgba(43,104,157,0.14)] md:hidden"><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 hover:bg-[#edf7ff] hover:text-[#2463eb]" href="#features">Features</a><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 hover:bg-[#edf7ff] hover:text-[#2463eb]" href="#templates">Templates</a><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 hover:bg-[#edf7ff] hover:text-[#2463eb]" href="#about">About us</a></nav>}
        </header>

        

        <section id="top" className="relative z-10 mx-auto flex min-h-[610px] max-w-5xl flex-col items-center px-5 pb-20 pt-12 text-center sm:px-6 sm:pt-14 lg:pt-16">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#b9dbfa] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#2463eb] shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> A calmer way to create
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[84px]">Make space for <span className="relative inline-block text-[#2463eb]">big ideas<svg className="absolute -bottom-3 left-0 h-3 w-full" viewBox="0 0 300 15" fill="none" aria-hidden="true"><path d="M3 10C74 2 196 3 296 8" stroke="#f2b84b" strokeWidth="5" strokeLinecap="round" /></svg></span>.</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#5f6b77] sm:text-lg">Sketch, plan, and explain anything with a simple canvas that keeps your thoughts moving.</p>
       

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <Button id="editor" href="#features" variant="primary">
                  Start drawing for free 
                  <ArrowRight className="h-4 w-4" />
            </Button>

            <Button href="#how-it-works" variant="secondary">
                  <Play className="h-4 w-4 fill-current" />See how it works
            </Button>
          </div>


          {doodles.map(({ className, color, icon: Icon }) => (
            <div key={className} className={`absolute hidden items-center justify-center sm:flex ${className} ${color}`}><Icon className="h-7 w-7" strokeWidth={1.8} /><span className="absolute -bottom-4 h-1.5 w-8 rounded-full bg-current opacity-40" /></div>
          ))}

          <div className="relative mt-20 h-36 w-full max-w-3xl sm:mt-24">
            <div className="absolute inset-x-[8%] top-5 h-24 rounded-[50%] border-2 border-dashed border-[#aac9e4] opacity-80" />
            <div className="absolute left-[14%] top-0 -rotate-6 rounded-xl border-2 border-[#2463eb] bg-white px-5 py-3 text-left shadow-[4px_4px_0_#2463eb]"><div className="mb-1 h-2 w-12 rounded bg-[#d7e8ff]" /><div className="h-2 w-20 rounded bg-[#eef4fa]" /></div>
            <div className="absolute right-[12%] top-8 rotate-6 rounded-xl border-2 border-[#ff725c] bg-white px-5 py-3 text-left shadow-[4px_4px_0_#ff725c]"><div className="mb-1 h-2 w-16 rounded bg-[#ffe0d9]" /><div className="h-2 w-10 rounded bg-[#fff0ed]" /></div>
            <div className="absolute left-1/2 top-12 h-10 w-10 -translate-x-1/2 rotate-45 rounded-lg border-2 border-[#f2b84b] bg-white shadow-[3px_3px_0_#f2b84b]" />
          </div>
        </section>

        <section id="features" className="relative z-10 border-t border-[#e7edf2] bg-white/75 px-6 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#2463eb]">Your ideas, unboxed</p><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to think out loud.</h2></div><a href="#about" className="inline-flex items-center gap-2 text-sm font-semibold text-[#2463eb]">Explore the canvas <ArrowRight className="h-4 w-4" /></a></div>
            <div className="grid gap-4 md:grid-cols-3">{features.map(({ icon: Icon, title, text }) => <div key={title} className="group rounded-2xl border border-[#e3ebf1] bg-[#fbfdff] p-6 transition-all hover:-translate-y-1 hover:border-[#b9d7f5] hover:shadow-[0_12px_30px_rgba(45,105,160,0.1)]"><div className="mb-7 grid h-11 w-11 place-items-center rounded-xl bg-[#e7f2ff] text-[#2463eb] transition-colors group-hover:bg-[#2463eb] group-hover:text-white"><Icon className="h-5 w-5" /></div><h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="text-sm leading-6 text-[#697784]">{text}</p></div>)}</div>
          </div>
        </section>

        <section id="templates" className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-16 text-center sm:px-10 lg:flex-row lg:px-16 lg:text-left"><div className="flex-1"><p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#ff725c]">Start anywhere</p><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">From a tiny sketch to a clear direction.</h2><p className="mt-4 max-w-lg leading-7 text-[#697784]">Use a blank canvas or pick a starting point. Sketchly stays out of the way, so the thinking stays yours.</p><div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-semibold text-[#35414e] lg:justify-start"><span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#4dbb8b]" /> Infinite canvas</span><span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#4dbb8b]" /> Smart shortcuts</span></div></div><div id="how-it-works" className="relative flex h-52 w-full max-w-md items-center justify-center overflow-hidden rounded-2xl border border-[#dae7f1] bg-[#edf7ff]"><div className="absolute h-44 w-64 rotate-[-7deg] rounded-2xl border-2 border-[#2463eb] bg-white shadow-[7px_7px_0_#b9dbfa]" /><div className="relative rotate-[-7deg] text-center"><Code2 className="mx-auto mb-2 h-8 w-8 text-[#2463eb]" /><p className="font-mono text-sm font-bold text-[#35414e]">ideas → clarity</p></div></div></section>

        <footer id="about" className="relative z-10 flex flex-col items-center justify-between gap-5 border-t border-[#e7edf2] px-6 py-7 text-sm text-[#697784] sm:flex-row sm:px-10 lg:px-16"><a href="#top" className="flex items-center gap-2 font-bold text-[#18212b]"><span className="grid h-6 w-6 place-items-center rounded-md bg-[#2463eb] text-white"><Pencil className="h-3.5 w-3.5" /></span> sketchly</a><p>Made for ideas that are still becoming.</p><div className="flex items-center gap-4"><a href="#github" aria-label="GitHub" className="transition-colors hover:text-[#2463eb]"></a><a href="#about" className="transition-colors hover:text-[#2463eb]">About</a></div>        </footer>
        {/* <footer id="about" className="relative z-10 flex flex-col items-center justify-between gap-5 border-t border-[#e7edf2] px-6 py-7 text-sm text-[#697784] sm:flex-row sm:px-10 lg:px-16"><a href="#top" className="flex items-center gap-2 font-bold text-[#18212b]"><span className="grid h-6 w-6 place-items-center rounded-md bg-[#2463eb] text-white"><Pencil className="h-3.5 w-3.5" /></span> sketchly</a><p>Made for ideas that are still becoming.</p><div className="flex items-center gap-4"><a href="#github" aria-label="GitHub" className="transition-colors hover:text-[#2463eb]"><Github className="h-4 w-4" /></a><a href="#about" className="transition-colors hover:text-[#2463eb]">About</a></div></footer> */}
    </main>
  );
}
