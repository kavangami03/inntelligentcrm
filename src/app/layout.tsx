import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { TopBar } from "@/components/layout/top-bar";
import { GearSymbols } from "@/components/brand/gear";
import { ClickEvents } from "@/components/analytics/click-events";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pages["/"].title, template: `%s | ${site.name}` },
  description: pages["/"].description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#004d96",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={fontVariables}>
      <body>
        <GearSymbols />
        <SkipLink />
        <Providers>
          <TopBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <ClickEvents />
      </body>
    </html>
  );
}
