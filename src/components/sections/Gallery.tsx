"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmbientPanel from "@/components/AmbientPanel";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal gallery: vertical scroll travels sideways through
 * oversized editorial frames. Falls back to a native horizontal scroller
 * for touch/reduced-motion.
 */
const FRAMES = [
  { title: "The counter", tone: "latte", w: "w-[70vw] sm:w-[42vw]", h: "h-[60vh]" },
  { title: "Iced Calmio", src: "/images/cup.png", pos: "object-[50%_45%]", w: "w-[70vw] sm:w-[30vw]", h: "h-[70vh]" },
  { title: "Reading corner", tone: "mocha", w: "w-[80vw] sm:w-[48vw]", h: "h-[55vh]" },
  { title: "Strawberry Refresher", src: "/images/strawberry.jpg", pos: "object-[50%_50%]", w: "w-[60vw] sm:w-[26vw]", h: "h-[46vh]" },
  { title: "Evening light", tone: "espresso", w: "w-[80vw] sm:w-[44vw]", h: "h-[65vh]" },
] as const;

export default function Gallery() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getDistance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          snap: {
            snapTo: 1 / (FRAMES.length - 1),
            duration: { min: 0.2, max: 0.8 },
            ease: "power2.inOut",
          },
          invalidateOnRefresh: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="gallery"
      aria-label="Gallery"
      className="relative overflow-hidden bg-cream"
    >
      <div className="flex min-h-svh flex-col justify-center py-20">
        <div className="mb-12 px-6 sm:px-16">
          <p className="mb-3 text-[11px] font-medium tracking-[0.35em] text-mocha uppercase">
            Gallery
          </p>
          <h2 className="text-5xl font-bold tracking-tighter text-espresso sm:text-7xl">
            Inside Calmio.
          </h2>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-6 pb-6 will-change-transform sm:gap-10 sm:px-16 [@media(pointer:fine)]:overflow-x-visible"
        >
          {FRAMES.map((frame) => (
            <figure
              key={frame.title}
              data-cursor
              className={`group relative shrink-0 snap-center overflow-hidden rounded-[2.5rem] shadow-xl ${frame.w} ${frame.h}`}
            >
              {"src" in frame ? (
                <Image
                  src={frame.src}
                  alt={`${frame.title} — Calmio Café`}
                  fill
                  sizes="70vw"
                  className={`object-cover ${frame.pos} transition-transform duration-1000 [transition-timing-function:var(--ease-calm)] group-hover:scale-110`}
                />
              ) : (
                <div className="absolute inset-0 transition-transform duration-1000 [transition-timing-function:var(--ease-calm)] group-hover:scale-110">
                  <AmbientPanel
                    tone={"tone" in frame ? frame.tone : "latte"}
                    className="h-full w-full"
                  />
                </div>
              )}
              {/* Glass caption slides up on hover */}
              <figcaption className="glass absolute bottom-4 left-4 translate-y-2 rounded-full px-5 py-2 text-sm font-medium text-espresso opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {frame.title}
              </figcaption>
            </figure>
          ))}

          {/* End card */}
          <div className="flex h-[46vh] w-[60vw] shrink-0 snap-center items-center justify-center sm:w-[24vw]">
            <p className="max-w-[16ch] text-center text-2xl font-bold tracking-tight text-mocha">
              The rest is better in person.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
