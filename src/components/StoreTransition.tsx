"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { STORE_URL } from "@/lib/site";

const StoreTransitionContext = createContext<{ goToStore: () => void }>({
  goToStore: () => {},
});

export const useStoreTransition = () => useContext(StoreTransitionContext);

/**
 * The "pour" transition: clicking Store floods the screen with espresso
 * from the bottom while the cup rises through it, then routes to the
 * ordering platform.
 */
export default function StoreTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [pouring, setPouring] = useState(false);
  const router = useRouter();
  const reduced = useReducedMotion();

  const goToStore = useCallback(() => {
    if (STORE_URL.startsWith("http")) {
      // External ordering platform — pour, then hand the browser over.
      if (reduced) {
        window.location.href = STORE_URL;
        return;
      }
      setPouring(true);
      setTimeout(() => (window.location.href = STORE_URL), 1350);
      return;
    }
    if (reduced) {
      router.push(STORE_URL);
      return;
    }
    setPouring(true);
    setTimeout(() => {
      router.push(STORE_URL);
      setTimeout(() => setPouring(false), 900);
    }, 1350);
  }, [router, reduced]);

  return (
    <StoreTransitionContext.Provider value={{ goToStore }}>
      {children}
      <AnimatePresence>
        {pouring && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            aria-hidden
          >
            {/* Espresso rising like a pour, with a wavy milk crema edge */}
            <motion.div
              className="absolute inset-x-0 bottom-0 bg-espresso"
              initial={{ height: "0%" }}
              animate={{ height: "120%" }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.15, 1] }}
            >
              <svg
                className="absolute -top-10 left-0 h-12 w-[200%] text-espresso"
                viewBox="0 0 1200 48"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0 48 Q 75 0 150 24 T 300 24 T 450 24 T 600 24 T 750 24 T 900 24 T 1050 24 T 1200 24 V 48 Z"
                  fill="currentColor"
                  animate={{ x: [0, -300] }}
                  transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
                />
              </svg>
            </motion.div>

            {/* The cup rises through the pour */}
            <motion.div
              className="absolute left-1/2 top-1/2 w-[min(38vh,300px)]"
              initial={{ x: "-50%", y: "60vh", scale: 0.7, rotate: -4 }}
              animate={{ x: "-50%", y: "-50%", scale: 1, rotate: 0 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/cup.png"
                alt=""
                width={892}
                height={1188}
                className="h-auto w-full rounded-[2rem] shadow-2xl"
                priority
              />
            </motion.div>

            <motion.p
              className="absolute inset-x-0 top-[72%] text-center text-sm tracking-[0.35em] text-cream/80 uppercase"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              Pouring you in
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </StoreTransitionContext.Provider>
  );
}
