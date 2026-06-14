"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function DesignSystem() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const colors = [
    { name: "Forest Green (Primary)", hex: "#0F3D2E", bgClass: "bg-forest", textClass: "text-cream", desc: "Main brand color. Used for deep editorial backgrounds and prominent titles." },
    { name: "Emerald (Secondary)", hex: "#1B6B4C", bgClass: "bg-emerald", textClass: "text-cream", desc: "Used for interactive states, borders, and premium accents." },
    { name: "Cream (Background)", hex: "#F4ECDD", bgClass: "bg-cream border border-forest/15", textClass: "text-ink", desc: "Primary page background. Warm, tactile, cozy feeling." },
    { name: "Warm Sand", hex: "#E8D9BE", bgClass: "bg-sand", textClass: "text-ink", desc: "Used for subtle card backdrops and soft contrast blocks." },
    { name: "Terracotta Orange", hex: "#E2682B", bgClass: "bg-terracotta", textClass: "text-cream", desc: "Signature brand accent. Selected for branding dots and steam details." },
    { name: "Warm Wood", hex: "#6B4A2B", bgClass: "bg-wood", textClass: "text-cream", desc: "Used for furniture-vibe structural assets and layout breaks." },
    { name: "Neon Lemon", hex: "#E9F25B", bgClass: "bg-neon-lemon", textClass: "text-ink", desc: "Used sparingly for energetic highlights like live matches or screening badges." },
    { name: "Ink", hex: "#14110D", bgClass: "bg-ink", textClass: "text-cream", desc: "Primary typography color. Bold, off-black, readable." },
  ];

  return (
    <main className="min-h-screen bg-cream text-ink pb-24 font-sans select-none">
      
      {/* Editorial Header */}
      <header className="border-b border-forest/10 py-16 px-6 sm:px-12 bg-forest text-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link href="/" className="text-xs uppercase tracking-widest text-neon-lemon font-bold hover:underline">
            &larr; Back to home
          </Link>
          <h1 className="text-5xl sm:text-7xl font-serif font-black tracking-tight leading-none">
            Design Tokens & Motion System
          </h1>
          <p className="text-base sm:text-xl text-cream/70 max-w-2xl font-light">
            Kiko&apos;s Coffee and Co interactive showcase. Designed to look warm, tactile, and modern with award-caliber micro-interactions.
          </p>

          {/* Diagnostic accessibility badge */}
          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-cream/10 border border-cream/20">
            <span className={`w-2 h-2 rounded-full ${prefersReducedMotion ? "bg-terracotta" : "bg-neon-lemon"}`} />
            System Motion Preference: {prefersReducedMotion ? "Reduced Motion (Active)" : "Standard Animations"}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 mt-16 space-y-20">
        
        {/* Color Palette Section */}
        <section className="space-y-6">
          <div className="border-b border-forest/10 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald">01. Colors & Palette</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {colors.map((color, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-2xl flex flex-col justify-between h-48 transition-all duration-300 hover:-translate-y-1 ${color.bgClass}`}
                data-cursor-text="COLOR"
              >
                <div>
                  <h3 className={`font-serif font-bold text-lg ${color.textClass}`}>{color.name}</h3>
                  <code className={`text-xs opacity-75 font-mono ${color.textClass}`}>{color.hex}</code>
                </div>
                <p className={`text-xs opacity-80 leading-relaxed ${color.textClass}`}>
                  {color.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Fluid Typography Section */}
        <section className="space-y-6">
          <div className="border-b border-forest/10 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald">02. Fluid Typography Scale</h2>
          </div>
          <p className="text-sm text-ink/70 max-w-xl">
            Responsive sizing scales calculated via CSS `clamp()` dynamically based on screen width. No breakpoints needed.
          </p>
          <div className="space-y-8 p-8 bg-sand/30 rounded-3xl border border-forest/5">
            <div className="border-b border-forest/5 pb-6">
              <span className="text-xs font-mono text-emerald block mb-1">text-7xl (Headline Display Serif)</span>
              <span className="text-7xl font-serif text-forest font-black tracking-tight block leading-none">
                Kiko&apos;s Coffee
              </span>
            </div>
            <div className="border-b border-forest/5 pb-6">
              <span className="text-xs font-mono text-emerald block mb-1">text-4xl (Sub-headline Serif)</span>
              <span className="text-4xl font-serif text-forest font-bold block">
                Come for coffee, stay for the vibe
              </span>
            </div>
            <div className="border-b border-forest/5 pb-6">
              <span className="text-xs font-mono text-emerald block mb-1">text-xl (Body Large Sans)</span>
              <span className="text-xl text-ink font-light leading-relaxed block">
                Signature drinks: vivid green & electric-blue mocktails, espresso, fresh mint tea.
              </span>
            </div>
            <div>
              <span className="text-xs font-mono text-emerald block mb-1">text-base (Body Copy Standard)</span>
              <span className="text-base text-ink leading-relaxed block">
                Deep emerald / forest-green walls, warm wood furniture, soft warm lighting. Lots of plants, a vintage MUSE vinyl record player, hand-painted African portrait art.
              </span>
            </div>
          </div>
        </section>

        {/* Custom Shadows & Glows */}
        <section className="space-y-6">
          <div className="border-b border-forest/10 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald">03. Custom Neon Glows</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-forest text-cream rounded-3xl space-y-4 shadow-neon-emerald hover:scale-[1.02] transition-transform duration-300" data-cursor-text="EMERALD">
              <h3 className="font-serif font-bold text-xl">Emerald Glow</h3>
              <p className="text-xs text-cream/70 leading-relaxed">
                Applying a rich emerald glow to dark cards. Useful for highlighted features in the cozy lounge zones.
              </p>
              <code className="text-[10px] font-mono block bg-black/20 p-2 rounded">shadow-neon-emerald</code>
            </div>

            <div className="p-8 bg-ink text-cream rounded-3xl space-y-4 shadow-neon-lemon hover:scale-[1.02] transition-transform duration-300" data-cursor-text="NEON">
              <h3 className="font-serif font-bold text-xl text-neon-lemon">Neon Lemon Glow</h3>
              <p className="text-xs text-cream/70 leading-relaxed">
                High contrast lemon glow for sports screenings and call-to-actions.
              </p>
              <code className="text-[10px] font-mono block bg-black/20 p-2 rounded text-neon-lemon">shadow-neon-lemon</code>
            </div>

            <div className="p-8 bg-cream border border-forest/10 rounded-3xl space-y-4 shadow-neon-orange hover:scale-[1.02] transition-transform duration-300" data-cursor-text="TERRACOTTA">
              <h3 className="font-serif font-bold text-xl text-terracotta">Terracotta Glow</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Warm orange glow derived from Kiko&apos;s brand logo dot accent.
              </p>
              <code className="text-[10px] font-mono block bg-black/20 p-2 rounded text-terracotta">shadow-neon-orange</code>
            </div>
          </div>
        </section>

        {/* Interactive Motion Elements */}
        <section className="space-y-6">
          <div className="border-b border-forest/10 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald">04. Motion Foundations</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Magnetic Button Area */}
            <div className="space-y-6">
              <h3 className="text-lg font-serif font-bold text-forest">Elastic Magnetic Buttons</h3>
              <p className="text-sm text-ink/70">
                Hover close to these buttons to test the elastic magnetic pull. They align magnetically with the mouse cursor within 80px range.
              </p>
              <div className="flex flex-wrap gap-6 p-8 bg-sand/20 rounded-3xl justify-center items-center min-h-[160px] border border-forest/5">
                <MagneticButton className="px-6 py-3 bg-forest text-cream font-bold text-xs rounded-full hover:bg-emerald transition-colors">
                  Forest Solid
                </MagneticButton>
                
                <MagneticButton className="px-6 py-3 bg-terracotta text-cream font-bold text-xs rounded-full hover:bg-emerald transition-colors" data-cursor-text="MIX">
                  Mix Vibe
                </MagneticButton>

                <MagneticButton className="w-12 h-12 bg-neon-lemon text-ink font-bold text-sm rounded-full flex items-center justify-center shadow-md hover:shadow-neon-lemon" data-cursor-text="PLAY">
                  &#9654;
                </MagneticButton>
              </div>
            </div>

            {/* Custom Cursor Interactions */}
            <div className="space-y-6">
              <h3 className="text-lg font-serif font-bold text-forest">Blended Cursor Modifiers</h3>
              <p className="text-sm text-ink/70">
                Hover over the cards below to watch the custom mouse pointer scale up and project descriptive taglines using `data-cursor-text`.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className="p-6 bg-forest/5 border border-forest/10 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-forest/10 transition-colors h-28"
                  data-cursor-text="SIP"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-forest">Sip Mocktail</span>
                </div>
                <div 
                  className="p-6 bg-forest/5 border border-forest/10 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-forest/10 transition-colors h-28"
                  data-cursor-text="RELAX"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-forest">Relax Lounge</span>
                </div>
                <div 
                  className="p-6 bg-forest/5 border border-forest/10 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-forest/10 transition-colors h-28"
                  data-cursor-text="GOAL"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-forest">Match Goal</span>
                </div>
                <div 
                  className="p-6 bg-forest/5 border border-forest/10 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-forest/10 transition-colors h-28"
                  data-cursor-text="GROOVE"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-forest">Spin Vinyl</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Scroll Reveal Section */}
        <section className="space-y-6">
          <div className="border-b border-forest/10 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald">05. Scroll-Triggered Reveal</h2>
          </div>
          <p className="text-sm text-ink/70 max-w-xl">
            Fades and slides up dynamically as they enter the screen, configured using Framer Motion. Try reloading or scrolling this section.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={0.1}>
              <div className="p-8 bg-sand/30 border border-forest/5 rounded-3xl text-center space-y-2">
                <span className="text-2xl font-serif text-forest font-bold block">01</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-emerald">Specialty Coffee</h4>
                <p className="text-xs text-ink/70">Single-origin beans, precision brewing temperature, and authentic espresso extractions.</p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="p-8 bg-sand/30 border border-forest/5 rounded-3xl text-center space-y-2">
                <span className="text-2xl font-serif text-forest font-bold block">02</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-emerald">Sports Screening</h4>
                <p className="text-xs text-ink/70">Big screens broadcasting intense matches in a high-energy lounge setting.</p>
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="p-8 bg-sand/30 border border-forest/5 rounded-3xl text-center space-y-2">
                <span className="text-2xl font-serif text-forest font-bold block">03</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-emerald">Cozy Lounge Vibe</h4>
                <p className="text-xs text-ink/70">Surrounded by green plants, playing vinyl record vibes, warm wood lighting.</p>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </main>
  );
}
