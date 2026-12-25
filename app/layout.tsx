import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/Motion";
import { asset } from "@/lib/assets";
import { site } from "@/lib/site";

const description = "Order Suhur and Iftar during Ramadan, delivered free to University of Jaffna students by the Muslim Majlis.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "majlisGo: Suhur and Iftar delivery", template: "%s | majlisGo" },
  description,
  openGraph: { type: "website", siteName: site.name, description },
};

export const viewport: Viewport = { themeColor: "#0e1b3d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const logo = asset("logo.png");
  return (
    <html lang="en" data-scroll-behavior="smooth" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <MotionProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-lamp focus:px-5 focus:py-3 focus:font-bold">Skip to content</a>
        <Header logo={logo} />
        <main id="main" className="flex-1">{children}</main>
        <Footer logo={logo} />
        <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
