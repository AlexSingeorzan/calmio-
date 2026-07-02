/**
 * Central place for brand facts and outbound links.
 * STORE_URL is where the "Store" CTA routes after the pour transition —
 * point it at the existing ordering platform.
 */
export const STORE_URL = "/store";

export const INSTAGRAM_URL = "https://instagram.com/calmiocafe";

export const ADDRESS = {
  line1: "Strada Liniștii 12",
  line2: "Cluj-Napoca, România",
  mapsUrl: "https://maps.google.com/?q=Calmio+Cafe",
};

export const HOURS: { days: string; time: string }[] = [
  { days: "Mon — Fri", time: "07:30 — 19:00" },
  { days: "Saturday", time: "09:00 — 19:00" },
  { days: "Sunday", time: "09:00 — 17:00" },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];
