import Image from "next/image";
import Link from "next/link";
import Wordmark from "@/components/Wordmark";

/**
 * Placeholder landing for the ordering platform. When the real ordering
 * URL is known, either point STORE_URL in src/lib/site.ts straight at it
 * (the pour transition handles external URLs) or embed it here.
 */
export default function StorePage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-cream px-6 text-center">
      <Wordmark className="text-3xl" />
      <div className="relative mt-10 aspect-[3/4] w-[min(50vw,220px)] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-milk/60">
        <Image
          src="/images/cup.png"
          alt="Calmio Café iced latte"
          fill
          priority
          sizes="220px"
          className="object-cover object-[50%_42%]"
        />
      </div>
      <h1 className="mt-8 text-4xl font-bold tracking-tighter text-espresso sm:text-5xl">
        The store lives here.
      </h1>
      <p className="mt-4 max-w-sm text-coffee/80">
        Point <code className="rounded bg-bone px-1.5 py-0.5 text-sm">STORE_URL</code> in{" "}
        <code className="rounded bg-bone px-1.5 py-0.5 text-sm">src/lib/site.ts</code> at
        your ordering platform and this page steps aside.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-transform duration-300 hover:scale-105"
      >
        ← Back to the café
      </Link>
    </main>
  );
}
