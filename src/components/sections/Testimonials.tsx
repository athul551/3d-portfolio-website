"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((next: number) => {
    setDir(next > 0 ? 1 : -1);
    setIndex((i) => (i + next + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => go(1), 6500);
    return () => clearInterval(id);
  }, [go]);

  const t = testimonials[index];

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
      <SectionHeading eyebrow="Clientele" title={<>Words from our <span className="text-gold-gradient">patrons</span></>} />

      <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/8 bg-ink-900/60 p-8 sm:p-14">
        <span className="pointer-events-none absolute left-8 top-2 select-none font-display text-[10rem] leading-none text-gold-500/10">
          “
        </span>

        <div className="relative min-h-[220px] sm:min-h-[200px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={t.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto max-w-3xl text-center"
            >
              <blockquote className="font-display text-2xl font-light leading-snug text-platinum sm:text-3xl md:text-4xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-base font-medium tracking-wide text-gold-200">
                  {t.name}
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-luxe text-platinum/45">
                  {t.role}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-platinum/70 transition-colors hover:border-gold-400/60 hover:text-gold-200"
          >
            ←
          </button>

          <div className="flex items-center gap-2.5">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-gold-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-platinum/70 transition-colors hover:border-gold-400/60 hover:text-gold-200"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
