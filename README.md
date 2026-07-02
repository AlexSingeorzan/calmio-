# Calmio Café

Brand-experience homepage for Calmio Café — a calm, warm, editorial landing
page designed to make people want to visit in person. Ordering lives on a
separate platform; the **Store** CTA routes there through a full-screen
"pour" transition.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css`)
- GSAP + ScrollTrigger (scroll choreography, parallax, timeline drawing)
- Framer Motion (reveals, the store pour transition)
- Lenis (smooth scrolling)

## Run it

```bash
npm install
npm run dev
```

## Where things live

| What | Where |
| --- | --- |
| Ordering platform URL (`STORE_URL`), address, hours, nav links | `src/lib/site.ts` |
| Colour palette, glass + grain utilities, motion keyframes | `src/app/globals.css` |
| Page sections | `src/components/sections/` |
| Store pour transition | `src/components/StoreTransition.tsx` |

## Notes

- Set `STORE_URL` in `src/lib/site.ts` to the real ordering platform (external
  URLs work — the pour transition hands the browser over afterwards).
- `AmbientPanel` components stand in for interior photography; swap them for
  real `<Image>`s as shots become available.
- All motion respects `prefers-reduced-motion`, and the custom cursor only
  activates on fine pointers.
