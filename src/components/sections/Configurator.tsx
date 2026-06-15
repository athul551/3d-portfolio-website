"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldButton from "@/components/ui/GoldButton";
import { metals, gems } from "@/lib/data";

const RingViewer = dynamic(() => import("@/components/three/RingViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold-500/30 border-t-gold-400" />
    </div>
  ),
});

const carats = ["1.0", "1.5", "2.0", "2.5", "3.0"];

export default function Configurator() {
  const [metal, setMetal] = useState(metals[0]);
  const [gem, setGem] = useState(gems[0]);
  const [carat, setCarat] = useState(carats[2]);

  const estimate = useMemo(() => {
    const base = 8200;
    const caratFactor = parseFloat(carat) * 6400;
    const gemFactor =
      gem.id === "diamond" ? 9000 : gem.id === "emerald" ? 7400 : 5200;
    const metalFactor = metal.id === "white" ? 2600 : 1800;
    const total = Math.round(base + caratFactor + gemFactor + metalFactor);
    return total.toLocaleString("en-US");
  }, [carat, gem, metal]);

  return (
    <section
      id="configurator"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36"
    >
      <SectionHeading
        eyebrow="The Configurator"
        title={
          <>
            Design your <span className="text-gold-gradient">heirloom</span>
          </>
        }
        subtitle="Compose a one-of-one piece. Every change is rendered live in 3D — metal, stone and carat, your way."
      />

      <Reveal className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          {/* Live preview */}
          <div className="relative h-[440px] overflow-hidden rounded-[2rem] border border-white/8 bg-ink-900/70 sm:h-[520px] lg:h-auto lg:min-h-[600px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.14),transparent_60%)]" />
            <RingViewer
              metalColor={metal.color}
              metalEmissive={metal.emissive}
              gemColor={gem.color}
              autoRotate
              enableZoom
            />
            <div className="pointer-events-none absolute left-6 top-6">
              <p className="eyebrow">Your Design</p>
              <p className="mt-2 font-display text-2xl text-platinum">
                {gem.name} · {metal.name}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-7 rounded-[2rem] border border-white/8 bg-ink-900/70 p-7 sm:p-9">
            <Control label="Metal">
              <div className="grid grid-cols-2 gap-3">
                {metals.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMetal(m)}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                      metal.id === m.id
                        ? "border-gold-400/60 bg-gold-500/10"
                        : "border-white/8 hover:border-white/20"
                    }`}
                  >
                    <span
                      className="h-5 w-5 rounded-full ring-1 ring-white/20"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #fff, ${m.color})`,
                      }}
                    />
                    <span className="text-xs uppercase tracking-wide text-platinum/80">
                      {m.name}
                    </span>
                  </button>
                ))}
              </div>
            </Control>

            <Control label="Centre Stone">
              <div className="flex flex-wrap gap-3">
                {gems.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGem(g)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 transition-all ${
                      gem.id === g.id
                        ? "border-gold-400/60 bg-gold-500/10"
                        : "border-white/8 hover:border-white/20"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30"
                      style={{ background: g.color }}
                    />
                    <span className="text-xs uppercase tracking-wide text-platinum/80">
                      {g.name}
                    </span>
                  </button>
                ))}
              </div>
            </Control>

            <Control label="Carat">
              <div className="flex flex-wrap gap-2.5">
                {carats.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCarat(c)}
                    className={`min-w-[58px] rounded-xl border px-3 py-2.5 text-sm transition-all ${
                      carat === c
                        ? "border-gold-400/60 bg-gold-500/10 text-gold-100"
                        : "border-white/8 text-platinum/70 hover:border-white/20"
                    }`}
                  >
                    {c}ct
                  </button>
                ))}
              </div>
            </Control>

            <div className="gold-divider h-px w-full" />

            <div className="flex items-end justify-between">
              <div>
                <p className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
                  Estimated From
                </p>
                <AnimatePresence mode="popLayout">
                  <motion.p
                    key={estimate}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-1 font-display text-4xl text-gold-gradient"
                  >
                    ${estimate}
                  </motion.p>
                </AnimatePresence>
              </div>
              <GoldButton href="#booking">Reserve This Design</GoldButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Control({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow mb-3">{label}</p>
      {children}
    </div>
  );
}
