"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import Wordmark from "@/components/Wordmark";
import { NAV_LINKS } from "@/lib/site";
import { useStoreTransition } from "@/components/StoreTransition";

/**
 * Floating glass pill navigation. Blur deepens once the page scrolls,
 * "Now Brewing" pulses live, Store is the single high-emphasis CTA.
 */
export default function Nav() {
  const { goToStore } = useStoreTransition();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6"
    >
      <nav
        aria-label="Main"
        className={`glass flex w-full max-w-4xl items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 transition-all duration-700 sm:pl-6 ${
          scrolled
            ? "backdrop-blur-2xl [background:color-mix(in_srgb,var(--color-milk)_62%,transparent)]"
            : ""
        }`}
      >
        {/* Left links */}
        <ul className="hidden items-center gap-5 text-[13px] font-medium tracking-wide text-coffee md:flex">
          {NAV_LINKS.slice(0, 2).map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Centre logo */}
        <a href="#top" aria-label="Calmio Café — home" className="shrink-0">
          <Wordmark className="text-lg sm:text-xl" />
        </a>

        {/* Right links + live dot + Store */}
        <div className="flex items-center gap-5">
          <ul className="hidden items-center gap-5 text-[13px] font-medium tracking-wide text-coffee md:flex">
            {NAV_LINKS.slice(2).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-opacity hover:opacity-60">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="hidden items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-mocha uppercase lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-soft absolute h-2 w-2 rounded-full bg-roast" />
            </span>
            Now Brewing
          </span>

          <Magnetic strength={0.25}>
            <button
              onClick={goToStore}
              className="rounded-full bg-espresso px-5 py-2.5 text-[13px] font-semibold tracking-wide text-cream shadow-lg transition-transform duration-300 hover:scale-[1.04] active:scale-95"
            >
              Store
            </button>
          </Magnetic>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
          >
            <span
              className={`h-[1.5px] w-5 bg-espresso transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-[1.5px] w-5 bg-espresso transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute top-full mt-3 w-[calc(100%-2rem)] max-w-4xl rounded-3xl p-6 md:hidden"
        >
          <ul className="flex flex-col gap-4 text-lg font-medium text-espresso">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
