"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import GoldButton from "@/components/ui/GoldButton";
import RingGlyph from "@/components/ui/RingGlyph";

const steps = [
  { n: "01", t: "Open the lens", d: "Launch the try-on from any device — no app required." },
  { n: "02", t: "Place your hand", d: "Our vision model maps your hand and finger in real time." },
  { n: "03", t: "See it shine", d: "The ring renders to true scale with live lighting and reflections." },
];

export default function TryOn() {
  return (
    <section id="try-on" className="relative overflow-hidden py-28 lg:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.08),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        {/* Copy */}
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500/60" />
              <span className="eyebrow">Virtual Try-On</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-4xl font-light leading-[1.05] text-platinum sm:text-5xl md:text-6xl">
              Wear it before you <span className="text-gold-gradient">own it</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-platinum/60 sm:text-lg">
              Our augmented try-on places any piece on your hand with photoreal
              lighting and true-to-life proportions — so the only surprise left is
              how perfectly it fits.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={0.2 + i * 0.08}>
                <div className="flex items-start gap-5">
                  <span className="font-display text-2xl text-gold-gradient">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-platinum">{s.t}</h3>
                    <p className="mt-1 text-sm font-light text-platinum/55">
                      {s.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <div className="mt-10">
              <GoldButton href="#booking">Launch Try-On</GoldButton>
            </div>
          </Reveal>
        </div>

        {/* AR viewport mockup */}
        <Reveal delay={0.2}>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
            <div className="absolute inset-0 rounded-[2.5rem] glass shadow-glass" />
            <div className="absolute inset-3 overflow-hidden rounded-[2rem] bg-gradient-to-b from-ink-800 to-ink">
              {/* Scan lines */}
              <motion.div
                animate={{ y: ["-10%", "110%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-gold-400/20 to-transparent"
              />
              {/* Corner brackets */}
              {[
                "left-5 top-5 border-l border-t",
                "right-5 top-5 border-r border-t",
                "left-5 bottom-5 border-l border-b",
                "right-5 bottom-5 border-r border-b",
              ].map((pos) => (
                <span
                  key={pos}
                  className={`absolute h-8 w-8 rounded-sm border-gold-300/70 ${pos}`}
                />
              ))}

              {/* Stylised hand + ring */}
              <svg
                viewBox="0 0 200 280"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                <path
                  d="M70 280 C58 220 58 180 66 150 C60 120 62 96 70 96 C78 96 80 120 80 142 L84 142 C84 110 88 86 96 86 C104 86 106 112 104 144 L108 144 C110 116 114 96 122 98 C130 100 128 128 124 150 C132 132 140 126 146 132 C152 138 146 158 136 178 C128 196 126 220 128 280 Z"
                  fill="url(#skin)"
                  fillOpacity="0.18"
                  stroke="rgba(240,221,151,0.35)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f0dd97" />
                    <stop offset="100%" stopColor="#8f6f1f" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[26%] top-[44%] w-20"
              >
                <RingGlyph className="w-full drop-shadow-[0_0_24px_rgba(212,175,55,0.5)]" />
              </motion.div>

              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full glass-gold px-4 py-2">
                <span className="h-2 w-2 animate-pulse-gold rounded-full bg-gold-300" />
                <span className="text-[0.6rem] uppercase tracking-luxe text-gold-200">
                  Tracking · Live
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
