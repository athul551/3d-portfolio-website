"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

export default function GoldButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  type = "button",
}: Props) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-[0.7rem] uppercase tracking-luxe transition-colors duration-500";

  const styles =
    variant === "solid"
      ? "bg-gold-gradient text-ink shadow-gold hover:shadow-gold-soft"
      : "glass-gold text-gold-200 hover:text-gold-100";

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "solid" && (
        <span className="absolute inset-0 z-0 -translate-x-full bg-gold-sheen bg-[length:200%_100%] transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 22 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${base} ${styles} ${className}`}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
