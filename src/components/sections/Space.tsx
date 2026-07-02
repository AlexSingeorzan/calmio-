"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "@/components/Magnetic";
import AmbientPanel from "@/components/AmbientPanel";

gsap.registerPlugin(ScrollTrigger);

/** Fullscreen parallax interlude for the café interior. */
export default function Space() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-space-bg]",
        { yPercent: -14, scale: 1.15 },
        {
          yPercent: 14,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
      gsap.from("[data-space-title]", {
        y: 90,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 60%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="The space"
      className="relative flex min-h-svh items-end overflow-hidden"
    >
      {/* Interior "photograph" — replace AmbientPanel with real imagery when shot */}
      <div data-space-bg className="absolute inset-0 will-change-transform">
        <AmbientPanel tone="espresso" className="h-full w-full" />
        {/* Soft window light falling across the room */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(247,241,230,0.16)_45%,transparent_60%)]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />

      <div className="relative z-10 w-full px-6 pb-24 sm:px-16">
        <p className="mb-4 text-[11px] font-medium tracking-[0.35em] text-cream/70 uppercase">
          The Space
        </p>
        <h2
          data-space-title
          className="max-w-4xl text-6xl leading-[0.95] font-bold tracking-tighter text-cream will-change-transform sm:text-8xl lg:text-9xl"
        >
          A room built for staying.
        </h2>
        <div className="mt-10">
          <Magnetic>
            <a
              href="#visit"
              className="glass inline-block rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-espresso transition-transform duration-300 hover:scale-[1.05] active:scale-95"
            >
              Visit us
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
