import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { site } from "@/lib/site";
import "./globals.css";

const newsreader = localFont({ src: "../fonts/newsreader_vf_latest_latin-opsz-normal.woff2", variable: "--font-newsreader", weight: "200 800", display: "swap" });
const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const sora = localFont({ src: "../fonts/sora-latin-wght-normal.woff2", variable: "--font-sora", weight: "100 800", display: "swap", preload: false });
const caveat = localFont({ src: "../fonts/caveat-latin-600-normal.woff2", variable: "--font-caveat", weight: "600", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "StraViTech | Business Growth Consulting, Software and Marketing", template: "%s | StraViTech" },
  description:
    "StraViTech plans and builds the systems established businesses grow on: strategy, structure, operations and digital presence. Schedule a free consultation.",
  icons: { icon: "/img/logo-mark-180.png", apple: "/img/logo-mark-180.png" },
};

export const viewport: Viewport = { themeColor: "#0a0f1c", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${newsreader.variable} ${inter.variable} ${sora.variable} ${caveat.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
