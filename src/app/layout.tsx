import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { CartDrawer, Footer, Header } from "@/components/Chrome";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL("https://theaurique.com"),
  title: { default: "Aurique | Two-step skincare, made in the UAE", template: "%s | Aurique" },
  description: "Two creams and you're done. Hydra Glow for the morning, Rejuvenate+ with retinal for the night. Made in the UAE.",
  robots: { index: false, follow: false }, // preview only: remove this line (and vercel.json) at launch
  openGraph: { images: ["/images/hero-duo.webp"], siteName: "Aurique", type: "website" },
};
export const viewport: Viewport = { themeColor: "#ff5fa8" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth"><body><CartProvider>
      <Header /><main id="main">{children}</main><Footer /><CartDrawer />
    </CartProvider></body></html>
  );
}
