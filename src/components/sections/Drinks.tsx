"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Signature drinks as an editorial spread — huge numerals, one floating
 * image per drink. Hover: the cup leans, condensation sheen sweeps across.
 * Each drink re-treats the same photograph with a different crop + tone
 * until dedicated photography exists.
 */
const DRINKS = [
  {
    name: "Iced Calmio",
    note: "Double espresso settling through cold oat milk. Our signature.",
    src: "/images/cup.png",
    crop: "object-[50%_40%]",
    filter: "",
    badge: null,
  },
  {
    name: "Slow White",
    note: "A flat white pulled long and quiet, textured like silk.",
    src: "/images/cup.png",
    crop: "object-[50%_72%]",
    filter: "sepia(0.25) brightness(1.06)",
    badge: null,
  },
  {
    name: "First Light",
    note: "Single-origin filter, brewed by hand. Different every season.",
    src: "/images/cup.png",
    crop: "object-[50%_18%]",
    filter: "sepia(0.35) contrast(0.95) brightness(1.02)",
    badge: null,
  },
  {
    name: "Strawberry Refresher",
    note: "Sparkling strawberry, lemon and mint, poured over ice. The seasonal drop that vanished in a day.",
    src: "/images/strawberry.jpg",
    crop: "object-[50%_50%]",
    filter: "",
    badge: "Sold out — back soon",
  },
] as const;

export default function Drinks() {
  return (
    <section
      id="menu"
      aria-label="Signature drinks"
      className="relative bg-bone px-6 py-32 sm:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-[11px] font-medium tracking-[0.35em] text-mocha uppercase">
          Signature Drinks
        </p>
        <h2 className="max-w-3xl text-5xl leading-[1.02] font-bold tracking-tighter text-espresso sm:text-7xl">
          Four ways to stay a while.
        </h2>

        <div className="mt-24 flex flex-col gap-28 sm:gap-36">
          {DRINKS.map((drink, i) => (
            <motion.article
              key={drink.name}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className={`group grid items-center gap-10 sm:grid-cols-2 ${
                i % 2 ? "sm:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Floating image */}
              <div className="relative mx-auto w-full max-w-sm" data-cursor>
                <div className="sheen relative aspect-[3/4] overflow-hidden rounded-[2.5rem] shadow-2xl transition-transform duration-700 [transition-timing-function:var(--ease-calm)] will-change-transform group-hover:-translate-y-3 group-hover:rotate-[1.5deg] group-hover:scale-[1.02]">
                  <Image
                    src={drink.src}
                    alt={`${drink.name} — Calmio Café`}
                    fill
                    sizes="(max-width: 640px) 90vw, 400px"
                    className={`object-cover transition-transform duration-1000 group-hover:scale-110 ${drink.crop}`}
                    style={{ filter: drink.filter || undefined }}
                  />
                  {drink.badge && (
                    <span className="glass-deep absolute top-5 left-5 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase">
                      {drink.badge}
                    </span>
                  )}
                  {/* Condensation forming on hover */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-1000 group-hover:opacity-100">
                    {[...Array(12)].map((_, d) => (
                      <span
                        key={d}
                        className="absolute rounded-full bg-milk/50 blur-[1px]"
                        style={{
                          width: 3 + (d % 3) * 2,
                          height: 4 + (d % 4) * 3,
                          left: `${8 + ((d * 37) % 84)}%`,
                          top: `${12 + ((d * 53) % 70)}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                {/* Reflection under the cup, shifting on hover */}
                <div className="mx-auto mt-3 h-6 w-2/3 rounded-full bg-espresso/10 blur-lg transition-all duration-700 group-hover:w-1/2 group-hover:bg-espresso/20" />
              </div>

              {/* Copy */}
              <div className={i % 2 ? "sm:text-right" : ""}>
                <span className="text-[8rem] leading-none font-bold tracking-tighter text-sand select-none sm:text-[11rem]">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
                  {drink.name}
                </h3>
                <p
                  className={`mt-5 max-w-xs text-lg leading-relaxed text-coffee/80 ${
                    i % 2 ? "sm:ml-auto" : ""
                  }`}
                >
                  {drink.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
