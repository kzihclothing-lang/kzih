import type { Metadata, Viewport } from "next";
import { Syne, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/navigation/Header";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/footer/Footer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090909",
};

export const metadata: Metadata = {
  title: {
    default: "KIZH — Built Different. Worn Differently.",
    template: "%s | KIZH",
  },
  description:
    "KIZH is an independent luxury streetwear fashion label built around gothic aesthetics, oversized silhouettes, and rebellious expression.",
  openGraph: {
    title: "KIZH — Built Different. Worn Differently.",
    description:
      "Independent luxury streetwear. Gothic aesthetics, oversized silhouettes, and statement graphics.",
    type: "website",
    siteName: "KIZH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="kizh-grain bg-obsidian text-bone antialiased selection:bg-bone selection:text-obsidian">
        <CartProvider>
          <SmoothScroll>
            <AnnouncementBar />
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CartDrawer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
