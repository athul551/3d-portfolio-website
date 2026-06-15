"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import RingGlyph from "@/components/ui/RingGlyph";
import { products } from "@/lib/data";

export default function Showcase() {
  return (
    <section id="showcase" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <SectionHeading
        align="left"
        eyebrow="Signature Pieces"
        title={
          <>
            The <span className="text-gold-gradient">Masterworks</span>
          </>
        }
        subtitle="Four icons of the house, each a study in light, proportion and restraint."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <motion.article
              whileHover="hover"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-ink-900"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <div
                  className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${p.accent}22, transparent 65%)`,
                  }}
                />
                <motion.div
                  variants={{ hover: { scale: 1.08, rotate: -4 } }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <RingGlyph accent={p.accent} className="h-3/4 w-3/4 drop-shadow-[0_0_30px_rgba(212,175,55,0.25)]" />
                </motion.div>

                <div className="absolute left-4 top-4 rounded-full glass-gold px-3 py-1 text-[0.6rem] uppercase tracking-luxe text-gold-200">
                  {p.tag}
                </div>

                {/* Hover reveal */}
                <motion.div
                  variants={{ hover: { opacity: 1, y: 0 } }}
                  initial={{ opacity: 0, y: 16 }}
                  className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl glass px-4 py-3"
                >
                  <span className="text-[0.65rem] uppercase tracking-luxe text-platinum/70">
                    {p.carat} · {p.metal}
                  </span>
                  <span className="text-gold-200">→</span>
                </motion.div>
              </div>

              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-luxe text-gold-300/70">
                    {p.collection}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-light text-platinum">
                    {p.name}
                  </h3>
                </div>
                <span className="font-display text-xl text-gold-200">{p.price}</span>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
