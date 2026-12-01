import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MotionProvider } from "@/components/Reveal";
const sans = localFont({
  src: [
    { path: "./fonts/lato-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://cal-dev.me"),
  title: {
    default: "Cal Dev — Design & Development by Kencalvin Mwenda",
    template: "%s | Cal Dev",
  },
  description:
    "Cal Dev is Kencalvin Mwenda’s development company, building thoughtful websites, useful web applications and connected systems. Explore the work and start a project.",
  openGraph: {
    type: "website",
    siteName: "Cal Dev",
    title: "Cal Dev — A little different. By design.",
    description:
      "Cal Dev, the development company by Kencalvin Mwenda. Websites, web applications and connected systems.",
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top" className={sans.variable}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
