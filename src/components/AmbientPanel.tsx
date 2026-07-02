"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Warm, slowly-breathing gradient panel used where photography would sit.
 * Swap the inner div for a real photo (<Image fill …/>) as imagery arrives.
 */
const TONES = {
  bone: ["var(--color-bone)", "var(--color-sand)", "var(--color-latte)"],
  latte: ["var(--color-sand)", "var(--color-latte)", "var(--color-oat)"],
  mocha: ["var(--color-latte)", "var(--color-oat)", "var(--color-mocha)"],
  espresso: ["var(--color-mocha)", "var(--color-coffee)", "var(--color-espresso)"],
} as const;

export default function AmbientPanel({
  tone = "latte",
  className = "",
}: {
  tone?: keyof typeof TONES;
  className?: string;
}) {
  const [a, b, c] = TONES[tone];
  const reduced = useReducedMotion();
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="absolute -inset-[30%] will-change-transform"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${a} 0%, transparent 55%),
            radial-gradient(circle at 70% 65%, ${c} 0%, transparent 60%),
            linear-gradient(160deg, ${b}, ${a})`,
        }}
        animate={reduced ? {} : { rotate: [0, 6, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Static grain so panels feel printed, not digital */}
      <div className="absolute inset-0 opacity-[0.08] mix-blend-multiply [background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27160%27%20height=%27160%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%270.9%27%20numOctaves=%272%27%20stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27/%3E%3C/svg%3E')]" />
    </div>
  );
}
