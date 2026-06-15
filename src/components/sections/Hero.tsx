"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GoldButton from "@/components/ui/GoldButton";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const ringY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 bg-radial-gold" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120vh] w-[120vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.10),transparent_60%)]" />

      {/* Giant ghost wordmark */}
      <motion.h1
        style={{ opacity: fade }}
        className="pointer-events-none absolute top-[16%] select-none text-center font-display text-[22vw] font-light leading-none text-white/[0.03] sm:text-[18vw]"
      >
        AURELIA
      </motion.h1>

      {/* 3D Ring */}
      <motion.div
        style={{ y: ringY, scale: ringScale }}
        className="absolute inset-0 z-10"
      >
        <HeroScene />
      </motion.div>

      {/* Overlay copy */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold-500/60" />
          <span className="eyebrow">Aurelia Maison · Est. 1924</span>
          <span className="h-px w-8 bg-gold-500/60" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[14vw] font-light leading-[0.92] text-platinum text-shadow-gold sm:text-7xl md:text-8xl"
        >
          Crafted for
          <span className="block text-gold-gradient">Eternity.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-7 max-w-xl text-base font-light leading-relaxed text-platinum/65 sm:text-lg"
        >
          Hand-finished gold rings set with ethically sourced diamonds — sculpted
          in our atelier and engineered to catch the light for a lifetime.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <GoldButton href="#collection">Explore the Collection</GoldButton>
          <GoldButton href="#configurator" variant="ghost">
            Design Your Own
          </GoldButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
            Scroll
          </span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1">
            <motion.span
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-gold-300"
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
