"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import AmbientPanel from "@/components/AmbientPanel";

gsap.registerPlugin(ScrollTrigger);

const LINES = ["We don't", "rush", "coffee."];

export default function Philosophy() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Each headline line slides up as it enters
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line) => {
        gsap.from(line, {
          yPercent: 120,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: line, start: "top 88%" },
        });
      });
      // Stacked imagery drifts at different speeds while scrolling through
      gsap.to("[data-drift='slow']", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to("[data-drift='fast']", {
        yPercent: -26,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      aria-label="Our philosophy"
      className="relative overflow-hidden bg-cream px-6 py-32 sm:py-44"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-8 text-[11px] font-medium tracking-[0.35em] text-mocha uppercase">
            Our Philosophy
          </p>
          <h2 className="text-[16vw] leading-[0.92] font-bold tracking-tighter text-espresso sm:text-8xl lg:text-9xl">
            {LINES.map((line) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span data-line className="block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-10 max-w-sm text-lg leading-relaxed text-coffee/80"
          >
            Calmio is built around one idea: the best part of coffee is the
            time it gives you. Every cup is an invitation to stay a little
            longer.
          </motion.p>
        </div>

        {/* Stacked imagery with glass captions */}
        <div className="relative mx-auto h-[520px] w-full max-w-sm">
          <div
            data-drift="slow"
            className="absolute top-0 left-0 h-72 w-56 overflow-hidden rounded-[2rem] shadow-2xl will-change-transform"
          >
            <AmbientPanel tone="latte" className="h-full w-full" />
            <span className="glass absolute bottom-3 left-3 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wide text-espresso">
              Morning light, 08:04
            </span>
          </div>
          <div
            data-drift="fast"
            className="absolute right-0 bottom-0 h-80 w-60 overflow-hidden rounded-[2rem] shadow-2xl will-change-transform"
          >
            <Image
              src="/images/cup.png"
              alt="Close crop of the Calmio iced latte, espresso blooming through milk"
              fill
              sizes="240px"
              className="object-cover object-[50%_38%]"
            />
            <span className="glass absolute bottom-3 left-3 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wide text-espresso">
              The slow pour
            </span>
          </div>
          <div
            data-drift="slow"
            className="absolute top-[38%] left-[30%] h-44 w-40 overflow-hidden rounded-[1.5rem] shadow-xl will-change-transform"
          >
            <AmbientPanel tone="mocha" className="h-full w-full" />
            <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-medium tracking-wide text-espresso">
              Roast nº3
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
