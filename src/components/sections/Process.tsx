"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { title: "Beans", copy: "Small-lot arabica, roasted for sweetness, never for speed." },
  { title: "Grinding", copy: "Ground seconds before brewing, dialled in every morning." },
  { title: "Extraction", copy: "Twenty-eight quiet seconds. We time it. You don't have to." },
  { title: "Milk", copy: "Steamed low and slow into a texture closer to cream than foam." },
  { title: "Serving", copy: "Set down gently, exactly the way you'd want to receive it." },
];

/** Vertical timeline whose coffee line draws itself as you travel down. */
export default function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const path = pathRef.current!;
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 60%",
          end: "bottom 75%",
          scrub: 0.8,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
        gsap.from(step, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 85%" },
          delay: (i % 2) * 0.1,
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Our process"
      className="relative overflow-hidden bg-bone px-6 py-32 sm:py-44"
    >
      <div className="relative mx-auto max-w-3xl">
        <p className="mb-3 text-center text-[11px] font-medium tracking-[0.35em] text-mocha uppercase">
          Our Process
        </p>
        <h2 className="text-center text-5xl font-bold tracking-tighter text-espresso sm:text-7xl">
          Five slow steps.
        </h2>

        <div className="relative mt-24">
          {/* Coffee line weaving between steps */}
          <svg
            aria-hidden
            className="absolute top-0 left-1/2 h-full w-40 -translate-x-1/2"
            viewBox="0 0 160 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M80 0 C 80 80, 20 120, 20 200 S 140 320, 140 400 S 20 520, 20 600 S 140 720, 140 800 S 80 920, 80 1000"
              stroke="var(--color-sand)"
              strokeWidth="2"
            />
            <path
              ref={pathRef}
              d="M80 0 C 80 80, 20 120, 20 200 S 140 320, 140 400 S 20 520, 20 600 S 140 720, 140 800 S 80 920, 80 1000"
              stroke="var(--color-roast)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="relative flex flex-col gap-20 sm:gap-24">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                data-step
                className={`glass relative w-full max-w-xs rounded-[2rem] p-7 will-change-transform sm:max-w-sm ${
                  i % 2 ? "ml-auto text-right" : ""
                }`}
              >
                <span className="text-[11px] font-semibold tracking-[0.3em] text-mocha uppercase">
                  Step 0{i + 1}
                </span>
                <h3 className="mt-2 text-3xl font-bold tracking-tight text-espresso">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-coffee/80">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
