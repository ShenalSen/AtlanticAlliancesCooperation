import type { Metadata, Viewport } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import { CookieSettings } from "@/components/site/cookie-settings";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { MotionProvider } from "@/components/site/motion-provider";
import { site } from "@/content/site";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const source = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#07111f", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${source.variable}`}>
      <head>
        <noscript><style>{`[data-needs-js]{display:none!important}`}</style></noscript>
      </head>
      <body>
        <a href="#main" className="sr-only z-50 bg-foam px-5 py-3 font-semibold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="-mt-20 overflow-x-clip outline-none print:mt-0">{children}</main>
          <Footer />
          <CookieSettings />
        </MotionProvider>
      </body>
    </html>
  );
}
