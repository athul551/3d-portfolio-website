"use client";

type Props = {
  className?: string;
  accent?: string;
};

let uid = 0;

export default function RingGlyph({ className = "", accent = "#f0dd97" }: Props) {
  const id = `rg-${uid++}`;
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7e7c4" />
          <stop offset="45%" stopColor="#d4af37" />
          <stop offset="70%" stopColor="#8f6f1f" />
          <stop offset="100%" stopColor="#f0dd97" />
        </linearGradient>
        <radialGradient id={`${id}-gem`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#7a6a2a" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Band */}
      <ellipse
        cx="100"
        cy="148"
        rx="58"
        ry="60"
        stroke={`url(#${id}-band)`}
        strokeWidth="11"
      />
      <ellipse
        cx="100"
        cy="148"
        rx="58"
        ry="60"
        stroke="#000"
        strokeOpacity="0.25"
        strokeWidth="2"
      />

      {/* Setting */}
      <path
        d="M86 96 L114 96 L108 74 L92 74 Z"
        fill={`url(#${id}-band)`}
      />

      {/* Diamond */}
      <g filter={`url(#${id}-glow)`}>
        <path
          d="M100 38 L120 62 L100 92 L80 62 Z"
          fill={`url(#${id}-gem)`}
          stroke="#fff"
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />
        <path d="M80 62 L120 62" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8" />
        <path d="M100 38 L100 92" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6" />
        <path d="M90 50 L110 50" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.6" />
      </g>
    </svg>
  );
}
