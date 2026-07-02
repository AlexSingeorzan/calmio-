import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import StoreTransitionProvider from "@/components/StoreTransition";

export const metadata: Metadata = {
  title: "Calmio Café — Coffee made to slow down",
  description:
    "A quiet room, a slow pour, and nowhere else you need to be. Calmio Café — specialty coffee, warm light, and time well spent.",
  openGraph: {
    title: "Calmio Café — Coffee made to slow down",
    description:
      "A quiet room, a slow pour, and nowhere else you need to be.",
    images: ["/images/cup.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f1e6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StoreTransitionProvider>
          <SmoothScroll />
          {children}
          <Cursor />
          <div className="grain" aria-hidden />
        </StoreTransitionProvider>
      </body>
    </html>
  );
}
