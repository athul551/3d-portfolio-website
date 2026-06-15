"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import RingGlyph from "@/components/ui/RingGlyph";
import { gallery } from "@/lib/data";

export default function Collection() {
  return (
    <section
      id="collection"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36"
    >
      <SectionHeading
        eyebrow="The Collection"
        title={
          <>
            A gallery of <span className="text-gold-gradient">light</span>
          </>
        }
        subtitle="Browse the maison's current edit — each piece numbered, certified and made to be worn forever."
      />

      <div className="mt-16 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[230px]">
        {gallery.map((g, i) => (
          <Reveal
            key={g.id}
            delay={i * 0.06}
            className={`${g.span} h-full`}
          >
            <motion.div
              whileHover="hover"
              className="group relative h-full w-full overflow-hidden rounded-3xl border border-white/8 bg-ink-900"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${g.hue} to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-100`}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.12),transparent_60%)]" />

              <motion.div
                variants={{ hover: { scale: 1.12, y: -8 } }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <RingGlyph className="h-2/3 w-2/3" />
              </motion.div>

              <motion.div
                variants={{ hover: { opacity: 1, y: 0 } }}
                initial={{ opacity: 0, y: 14 }}
                className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent p-5"
              >
                <div>
                  <h3 className="font-display text-2xl font-light text-platinum">
                    {g.name}
                  </h3>
                  <p className="text-[0.65rem] uppercase tracking-luxe text-platinum/55">
                    {g.detail}
                  </p>
                </div>
                <span className="text-gold-200">→</span>
              </motion.div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
