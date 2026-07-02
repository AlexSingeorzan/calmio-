"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { useStoreTransition } from "@/components/StoreTransition";

const HEADLINE = ["Coffee", "made", "to", "slow", "down."];

/** Floating coffee-bean silhouette. */
function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden>
      <path
        d="M20 2C9 2 2 14 2 28s7 26 18 26 18-12 18-26S31 2 20 2Z"
        fill="currentColor"
      />
      <path
        d="M20 4c4 8 4 40 0 48"
        stroke="var(--color-cream)"
        strokeWidth="3"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

export default function Hero() {
  const { goToStore } = useStoreTransition();
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  /* Mouse parallax + drifting light, GPU-only transforms. */
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      gsap.to("[data-blob='a']", {
        xPercent: 12,
        yPercent: -10,
        scale: 1.15,
        duration: 14,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to("[data-blob='b']", {
        xPercent: -14,
        yPercent: 12,
        scale: 0.9,
        duration: 18,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.utils.toArray<HTMLElement>("[data-bean]").forEach((bean, i) => {
        gsap.to(bean, {
          y: gsap.utils.random(-40, -90),
          x: gsap.utils.random(-30, 30),
          rotation: gsap.utils.random(-50, 50),
          duration: gsap.utils.random(9, 14),
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: i * 0.7,
        });
      });
    }, root);

    const layers = root.querySelectorAll<HTMLElement>("[data-parallax]");
    const setters = Array.from(layers).map((el) => ({
      depth: Number(el.dataset.parallax),
      x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
    }));
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setters.forEach((s) => {
        s.x(nx * 60 * s.depth);
        s.y(ny * 40 * s.depth);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16"
    >
      {/* Drifting light + warm spot that swallows the photo edge */}
      <div aria-hidden className="absolute inset-0">
        <div
          data-blob="a"
          className="absolute -top-[20%] -left-[10%] h-[70vh] w-[70vh] rounded-full bg-bone blur-3xl"
        />
        <div
          data-blob="b"
          className="absolute -right-[15%] bottom-[-10%] h-[80vh] w-[80vh] rounded-full bg-sand/70 blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 h-[85vh] w-[85vh] -translate-x-1/2 -translate-y-[42%] rounded-full bg-[radial-gradient(circle,var(--color-latte)_0%,var(--color-sand)_38%,transparent_68%)] opacity-80" />
      </div>

      {/* Floating beans, far layer */}
      <div aria-hidden data-parallax="0.3" className="absolute inset-0 text-mocha/25">
        <Bean data-bean className="absolute top-[18%] left-[12%] w-5 rotate-12" />
        <Bean data-bean className="absolute top-[30%] right-[14%] w-7 -rotate-45" />
        <Bean data-bean className="absolute bottom-[24%] left-[20%] w-4 rotate-90" />
        <Bean data-bean className="absolute right-[22%] bottom-[30%] w-5 rotate-6" />
        <Bean data-bean className="absolute top-[60%] left-[8%] w-6 -rotate-12" />
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        {/* Headline */}
        <h1 className="max-w-5xl text-[13vw] leading-[0.95] font-bold tracking-tighter text-espresso sm:text-[9vw] lg:text-[7.5rem]">
          {HEADLINE.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block will-change-transform"
              initial={{ y: "110%", opacity: 0, rotate: 3 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{
                duration: 1.1,
                delay: 0.15 + i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
              {i < HEADLINE.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-6 max-w-md text-base leading-relaxed text-coffee/80 sm:text-lg"
        >
          A quiet room, a slow pour, and nowhere else you need to be.
        </motion.p>

        {/* The cup */}
        <motion.div
          data-parallax="0.8"
          initial={{ opacity: 0, y: 60, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.55, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 w-[min(64vw,340px)] sm:w-[min(40vw,380px)]"
        >
          {/* Steam particles */}
          <div aria-hidden className="absolute -top-6 left-1/2 z-10 -translate-x-1/2">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="steam-particle absolute h-10 w-10 rounded-full bg-milk/70 blur-xl"
                style={
                  {
                    left: `${(i - 1.5) * 22}px`,
                    "--dur": `${4.5 + i}s`,
                    "--delay": `${i * 1.2}s`,
                    "--drift": `${(i % 2 ? -1 : 1) * 14}px`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="animate-float-slow will-change-transform">
            <Image
              src="/images/cup.png"
              alt="Calmio Café iced latte — espresso melting into cold milk over sparkling ice"
              width={892}
              height={1188}
              priority
              sizes="(max-width: 640px) 64vw, 380px"
              className="h-auto w-full [mask-image:radial-gradient(ellipse_62%_58%_at_50%_46%,black_52%,transparent_76%)]"
            />
            {/* Glass reflection sliding across the cup */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-[20%] top-[18%] bottom-[12%] overflow-hidden rounded-[3rem]"
            >
              <motion.div
                className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-milk/35 to-transparent"
                animate={reduced ? {} : { x: ["-150%", "450%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatDelay: 2.5 }}
              />
            </div>
          </div>

          {/* Soft grounding shadow */}
          <div
            aria-hidden
            className="absolute -bottom-4 left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-full bg-espresso/15 blur-xl"
          />
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic>
            <button
              onClick={goToStore}
              className="rounded-full bg-espresso px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-xl transition-all duration-300 hover:scale-[1.05] hover:shadow-2xl active:scale-95"
            >
              Visit Store
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href="#about"
              className="glass inline-block rounded-full px-8 py-4 text-sm font-semibold tracking-wide text-espresso transition-all duration-300 hover:scale-[1.05] active:scale-95"
            >
              Our Story
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.35em] text-mocha uppercase"
      >
        <motion.span
          className="inline-block"
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll slowly
        </motion.span>
      </motion.div>
    </section>
  );
}
