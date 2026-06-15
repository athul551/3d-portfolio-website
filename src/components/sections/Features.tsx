"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    title: "Ray-Traced Brilliance",
    body: "Every facet is rendered with realistic reflections and HDR lighting so the fire of each stone is unmistakable.",
    icon: "M12 2l2.4 6.9H22l-6 4.3 2.3 7L12 16l-6.3 4.2 2.3-7-6-4.3h7.6z",
  },
  {
    title: "360° Inspection",
    body: "Rotate, zoom and inspect materials in real time. Examine the metal, prongs and pavé from any angle.",
    icon: "M12 4a8 8 0 100 16 8 8 0 000-16zm0 0v4m0 8v4m8-8h-4M4 12h4",
  },
  {
    title: "Bespoke Configurator",
    body: "Compose your own masterpiece — choose the metal, the centre stone and the setting, previewed instantly in 3D.",
    icon: "M4 7h16M4 12h10M4 17h7",
  },
  {
    title: "Virtual Try-On",
    body: "See how a piece sits on the hand before it ever leaves the atelier, with true-to-life scale and lighting.",
    icon: "M7 11V7a5 5 0 0110 0v4m-9 0h8a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2v-6a2 2 0 012-2z",
  },
];

export default function Features() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <SectionHeading
        eyebrow="The Experience"
        title={
          <>
            Engineered like <span className="text-gold-gradient">couture</span>
          </>
        }
        subtitle="A cinematic, tactile way to discover fine jewelry — built with the precision of a master jeweler and the polish of a flagship boutique."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative h-full overflow-hidden rounded-3xl glass p-7"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-radial-gold opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl glass-gold">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 stroke-gold-300"
                  fill="none"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-light text-platinum">
                {f.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-platinum/55">
                {f.body}
              </p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
