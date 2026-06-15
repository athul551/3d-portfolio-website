"use client";

import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: Props) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow ? (
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500/60" />
            <span className="eyebrow">{eyebrow}</span>
            <span className="h-px w-8 bg-gold-500/60" />
          </div>
        </Reveal>
      ) : null}
      <Reveal delay={0.08}>
        <h2 className="font-display text-4xl font-light leading-[1.05] text-platinum sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p
            className={`max-w-2xl text-base font-light leading-relaxed text-platinum/60 sm:text-lg ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
