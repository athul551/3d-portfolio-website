"use client";

const items = [
  "Ethically Sourced Diamonds",
  "18k & 24k Solid Gold",
  "Lifetime Craftsmanship Warranty",
  "Bespoke Atelier Commissions",
  "Conflict-Free · GIA Certified",
  "Hand-Finished in Florence",
];

export default function Marquee() {
  return (
    <div className="relative border-y border-white/5 bg-ink-900/60 py-5">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 items-center gap-12 whitespace-nowrap pr-12 [animation:marquee_28s_linear_infinite]">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="text-[0.72rem] uppercase tracking-luxe text-platinum/55">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-gold-500/70" />
            </span>
          ))}
        </div>
        <div
          aria-hidden
          className="flex shrink-0 items-center gap-12 whitespace-nowrap pr-12 [animation:marquee_28s_linear_infinite]"
        >
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="text-[0.72rem] uppercase tracking-luxe text-platinum/55">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-gold-500/70" />
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
