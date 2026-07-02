"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Liquid custom cursor: a small espresso dot with a trailing glass ring
 * that swells over anything interactive. Fine pointers only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    // Stay invisible until the pointer actually enters the page.
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    let revealed = false;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const move = (e: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
        gsap.to(ring, { autoAlpha: 0.6, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const interactive = (e.target as HTMLElement).closest?.(
        "a, button, [data-cursor]"
      );
      gsap.to(ring, {
        scale: interactive ? 2.4 : 1,
        opacity: interactive ? 0.9 : 0.6,
        duration: 0.5,
        ease: "elastic.out(1, 0.7)",
      });
      gsap.to(dot, { scale: interactive ? 0.4 : 1, duration: 0.3 });
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden [@media(pointer:fine)]:block">
      <div
        ref={ringRef}
        className="glass fixed top-0 left-0 h-10 w-10 rounded-full opacity-60"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-espresso"
      />
    </div>
  );
}
