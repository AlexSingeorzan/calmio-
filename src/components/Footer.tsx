"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Wordmark from "@/components/Wordmark";
import Magnetic from "@/components/Magnetic";
import { INSTAGRAM_URL } from "@/lib/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-cream px-6 pt-28 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-md text-lg leading-relaxed text-coffee/70 italic"
        >
          “Somewhere between the first sip and the last, the day slows down.”
        </motion.blockquote>

        {/* Newsletter */}
        <form
          className="mt-12 flex w-full max-w-md items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSent(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email, for slow news"
            className="glass w-full rounded-full px-6 py-4 text-sm text-espresso outline-none placeholder:text-mocha/70 focus:ring-2 focus:ring-oat"
          />
          <Magnetic strength={0.2}>
            <button
              type="submit"
              className="shrink-0 rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-cream transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              {sent ? "✓" : "Join"}
            </button>
          </Magnetic>
        </form>
        <p className="mt-3 h-5 text-[12px] text-mocha" aria-live="polite">
          {sent ? "Welcome in. We write rarely, and only when it's worth it." : ""}
        </p>

        {/* Socials */}
        <div className="mt-10 flex gap-6 text-[13px] font-semibold tracking-wide text-coffee">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-60">
            Instagram
          </a>
          <a href="mailto:hello@calmiocafe.com" className="transition-opacity hover:opacity-60">
            Email
          </a>
          <a href="#top" className="transition-opacity hover:opacity-60">
            Back to top ↑
          </a>
        </div>

        {/* Giant wordmark bleeding off the bottom */}
        <div className="pointer-events-none mt-16 w-full select-none" aria-hidden>
          <Wordmark className="block text-center text-[13vw] leading-[0.8] opacity-90" />
        </div>

        <p className="mt-10 text-[11px] tracking-wide text-mocha/80">
          © {new Date().getFullYear()} Calmio Café. Brewed slowly.
        </p>
      </div>
    </footer>
  );
}
