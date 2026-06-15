"use client";

import { navLinks } from "@/lib/data";

const social = ["Instagram", "Pinterest", "YouTube", "Journal"];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-ink-900">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <span className="font-display text-3xl tracking-[0.3em] text-platinum">
              AURELIA
            </span>
            <p className="mt-4 text-sm font-light leading-relaxed text-platinum/50">
              A maison of fine gold jewelry. Hand-finished, ethically sourced and
              crafted for eternity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow mb-4">Explore</p>
              <ul className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm font-light text-platinum/55 transition-colors hover:text-gold-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Maison</p>
              <ul className="flex flex-col gap-3">
                {["Heritage", "Craftsmanship", "Sustainability", "Careers"].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#story"
                        className="text-sm font-light text-platinum/55 transition-colors hover:text-gold-200"
                      >
                        {l}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Follow</p>
              <ul className="flex flex-col gap-3">
                {social.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm font-light text-platinum/55 transition-colors hover:text-gold-200"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-14 h-px w-full" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[0.7rem] uppercase tracking-[0.2em] text-platinum/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelia Maison · Crafted for Eternity</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold-200">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-gold-200">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
