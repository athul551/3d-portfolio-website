"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import GoldButton from "@/components/ui/GoldButton";

const boutiques = [
  { city: "Florence", line: "Via de' Tornabuoni 12" },
  { city: "Paris", line: "8 Place Vendôme" },
  { city: "New York", line: "5th Avenue at 57th" },
];

export default function Booking() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    interest: "Engagement Ring",
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="booking"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        {/* Left — invitation */}
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500/60" />
              <span className="eyebrow">Private Appointments</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-4xl font-light leading-[1.05] text-platinum sm:text-5xl md:text-6xl">
              Begin your <span className="text-gold-gradient">commission</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-platinum/60">
              Reserve a private consultation with a master jeweler — in a boutique
              or by video. We will guide you from first sketch to final polish.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-col gap-6">
            {boutiques.map((b, i) => (
              <Reveal key={b.city} delay={0.2 + i * 0.08}>
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full glass-gold text-gold-200">
                    ◈
                  </span>
                  <div>
                    <p className="text-base font-medium text-platinum">{b.city}</p>
                    <p className="text-sm font-light text-platinum/50">{b.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-col gap-1 text-sm text-platinum/55">
              <a
                href="mailto:atelier@aurelia.example"
                className="transition-colors hover:text-gold-200"
              >
                atelier@aurelia.example
              </a>
              <a href="tel:+10000000000" className="transition-colors hover:text-gold-200">
                +1 (000) 000-0000
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right — form */}
        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-[2rem] glass p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-2xl text-ink">
                    ✓
                  </div>
                  <h3 className="font-display text-3xl font-light text-platinum">
                    Thank you, {form.name || "friend"}.
                  </h3>
                  <p className="mt-3 max-w-sm text-sm font-light text-platinum/55">
                    Your request has been received. A member of the atelier will
                    reach out within 24 hours to confirm your appointment.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 text-[0.7rem] uppercase tracking-luxe text-gold-200 underline-offset-4 hover:underline"
                  >
                    Book another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="flex flex-col gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name">
                      <input
                        required
                        value={form.name}
                        onChange={update("name")}
                        placeholder="Jane Aurelia"
                        className="input"
                      />
                    </Field>
                    <Field label="Email">
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="you@email.com"
                        className="input"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Preferred Date">
                      <input
                        type="date"
                        value={form.date}
                        onChange={update("date")}
                        className="input"
                      />
                    </Field>
                    <Field label="Interest">
                      <select
                        value={form.interest}
                        onChange={update("interest")}
                        className="input"
                      >
                        <option>Engagement Ring</option>
                        <option>Wedding Band</option>
                        <option>Bespoke Commission</option>
                        <option>High Jewelry</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Message">
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Tell us about the piece you imagine…"
                      className="input resize-none"
                    />
                  </Field>

                  <div className="mt-2">
                    <GoldButton type="submit" className="w-full sm:w-auto">
                      Request Appointment
                    </GoldButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          padding: 0.8rem 1rem;
          font-size: 0.9rem;
          color: #e9e7e2;
          outline: none;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        :global(.input::placeholder) {
          color: rgba(233, 231, 226, 0.35);
        }
        :global(.input:focus) {
          border-color: rgba(212, 175, 55, 0.6);
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.12);
        }
        :global(.input option) {
          background: #101012;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[0.6rem] uppercase tracking-luxe text-platinum/45">
        {label}
      </span>
      {children}
    </label>
  );
}
