"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/data";

export default function Story() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Progressive fill of the timeline spine.
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top 65%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );

      // Stagger entries in.
      gsap.utils.toArray<HTMLElement>(".tl-entry").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" },
          }
        );
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      className="relative mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36"
    >
      <SectionHeading
        eyebrow="The Atelier"
        title={
          <>
            A century of <span className="text-gold-gradient">fire</span>
          </>
        }
        subtitle="From a candlelit Florentine workshop to a digital atelier — the same obsession with light, a hundred years on."
      />

      <div ref={wrap} className="relative mt-20">
        {/* Spine */}
        <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
          <div
            ref={line}
            className="h-full w-full origin-top bg-gradient-to-b from-gold-300 via-gold-500 to-gold-700"
          />
        </div>

        <div className="flex flex-col gap-16">
          {timeline.map((t, i) => {
            const left = i % 2 === 0;
            return (
              <div
                key={t.year}
                className={`tl-entry relative flex md:items-center ${
                  left ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Node */}
                <span className="absolute left-4 top-1.5 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-gold-300 shadow-gold md:left-1/2" />

                <div
                  className={`w-full pl-12 md:w-1/2 md:pl-0 ${
                    left ? "md:pr-14 md:text-right" : "md:pl-14"
                  }`}
                >
                  <span className="font-display text-5xl font-light text-gold-gradient">
                    {t.year}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-light text-platinum">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-platinum/55">
                    {t.body}
                  </p>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
