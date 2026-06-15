"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { metals } from "@/lib/data";

const RingViewer = dynamic(() => import("@/components/three/RingViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold-500/30 border-t-gold-400" />
    </div>
  ),
});

export default function ViewerSection() {
  const [metal, setMetal] = useState(metals[0]);
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <section
      id="viewer"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36"
    >
      <SectionHeading
        eyebrow="Interactive Viewer"
        title={
          <>
            Inspect every <span className="text-gold-gradient">facet</span>
          </>
        }
        subtitle="Drag to rotate a full 360°, scroll to zoom, and switch metals to study how light travels across each surface."
      />

      <Reveal className="mt-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-ink-900/70">
          <div className="grid gap-0 lg:grid-cols-[1.6fr_1fr]">
            {/* Canvas */}
            <div
              className="relative h-[440px] sm:h-[520px] lg:h-[600px]"
              data-cursor="hover"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.12),transparent_60%)]" />
              <RingViewer
                metalColor={metal.color}
                metalEmissive={metal.emissive}
                gemColor="#ffffff"
                autoRotate={autoRotate}
                enableZoom
              />
              <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full glass px-4 py-2 text-[0.6rem] uppercase tracking-luxe text-platinum/60">
                Drag · Scroll to Zoom
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col justify-center gap-8 border-t border-white/8 p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div>
                <p className="eyebrow mb-4">Material</p>
                <div className="grid grid-cols-2 gap-3">
                  {metals.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMetal(m)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                        metal.id === m.id
                          ? "border-gold-400/60 bg-gold-500/10"
                          : "border-white/8 hover:border-white/20"
                      }`}
                    >
                      <span
                        className="h-6 w-6 rounded-full ring-1 ring-white/20"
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
              </div>

              <div className="gold-divider h-px w-full" />

              <button
                onClick={() => setAutoRotate((v) => !v)}
                className="flex items-center justify-between rounded-2xl glass px-4 py-3.5"
              >
                <span className="text-xs uppercase tracking-wide text-platinum/80">
                  Auto Rotation
                </span>
                <span
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    autoRotate ? "bg-gold-500/80" : "bg-white/10"
                  }`}
                >
                  <motion.span
                    layout
                    className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
                    animate={{ left: autoRotate ? 22 : 2 }}
                  />
                </span>
              </button>

              <dl className="grid grid-cols-2 gap-y-5 text-sm">
                <div>
                  <dt className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
                    Centre Stone
                  </dt>
                  <dd className="mt-1 font-display text-xl text-platinum">2.4 ct</dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
                    Clarity
                  </dt>
                  <dd className="mt-1 font-display text-xl text-platinum">VVS1</dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
                    Cut
                  </dt>
                  <dd className="mt-1 font-display text-xl text-platinum">Excellent</dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] uppercase tracking-luxe text-platinum/40">
                    Certification
                  </dt>
                  <dd className="mt-1 font-display text-xl text-platinum">GIA</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
