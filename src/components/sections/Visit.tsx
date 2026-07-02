"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { ADDRESS, HOURS, INSTAGRAM_URL } from "@/lib/site";
import { useStoreTransition } from "@/components/StoreTransition";

/** Abstract warm-toned street map with a pulsing pin — no third-party tiles. */
function MapArt() {
  return (
    <svg
      viewBox="0 0 800 520"
      className="h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="520" fill="var(--color-bone)" />
      {/* Blocks */}
      {[
        [40, 40, 180, 120], [260, 40, 220, 160], [520, 40, 240, 100],
        [40, 200, 140, 180], [520, 180, 110, 200], [670, 180, 90, 200],
        [40, 420, 240, 60], [320, 300, 160, 180], [520, 420, 240, 60],
      ].map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x} y={y} width={w} height={h} rx="14"
          fill="var(--color-sand)" opacity={0.55 + (i % 3) * 0.12}
        />
      ))}
      {/* Streets */}
      <path d="M0 180 H800 M0 400 H800 M240 0 V520 M500 0 V520" stroke="var(--color-cream)" strokeWidth="22" />
      <path d="M240 180 Q 370 290 500 400" stroke="var(--color-cream)" strokeWidth="14" fill="none" />
      {/* Park */}
      <circle cx="380" cy="120" r="46" fill="var(--color-latte)" opacity="0.7" />
      {/* Pin at the café */}
      <g transform="translate(370, 290)">
        <circle r="34" fill="var(--color-roast)" opacity="0.15">
          <animate attributeName="r" values="24;44;24" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.25;0;0.25" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="12" fill="var(--color-roast)" />
        <circle r="4.5" fill="var(--color-cream)" />
      </g>
    </svg>
  );
}

export default function Visit() {
  const { goToStore } = useStoreTransition();

  return (
    <section
      id="visit"
      aria-label="Visit Calmio"
      className="relative bg-cream px-6 py-32 sm:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-[11px] font-medium tracking-[0.35em] text-mocha uppercase">
          Visit Calmio
        </p>
        <h2 className="text-5xl font-bold tracking-tighter text-espresso sm:text-7xl">
          Come find the quiet.
        </h2>

        <div className="relative mt-16 overflow-hidden rounded-[2.5rem] shadow-2xl">
          <div className="h-[520px] sm:h-[560px]">
            <MapArt />
          </div>

          {/* Floating glass location card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute right-4 bottom-4 left-4 rounded-[2rem] p-7 sm:left-auto sm:w-[360px] sm:p-8 md:top-8 md:right-8 md:bottom-auto"
          >
            <h3 className="text-2xl font-bold tracking-tight text-espresso">
              Calmio Café
            </h3>
            <p className="mt-1 text-[15px] text-coffee/80">
              {ADDRESS.line1}
              <br />
              {ADDRESS.line2}
            </p>

            <dl className="mt-5 space-y-1.5 border-t border-espresso/10 pt-5 text-[14px]">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between">
                  <dt className="text-coffee/70">{h.days}</dt>
                  <dd className="font-medium text-espresso">{h.time}</dd>
                </div>
              ))}
            </dl>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-[13px] font-semibold tracking-wide text-roast transition-opacity hover:opacity-60"
            >
              @calmiocafe ↗
            </a>

            <div className="mt-6 flex gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={ADDRESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-block rounded-full px-5 py-3 text-[13px] font-semibold text-espresso transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  Directions
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  onClick={goToStore}
                  className="rounded-full bg-espresso px-5 py-3 text-[13px] font-semibold text-cream shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  Store
                </button>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
