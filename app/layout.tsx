import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Shell from "@/components/Shell";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Opening from "@/components/Opening";
import Cursor from "@/components/Cursor";
import { site } from "@/lib/site";
import "./globals.css";

// Anek Latin (SIL Open Font License), trimmed to the characters, weights and widths used here.
const anek = localFont({ src: "./fonts/anek-latin.woff2", variable: "--font-anek", display: "swap", weight: "400 600", declarations: [{ prop: "font-stretch", value: "88% 112%" }] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Srishti Modular Systems | Modular office furniture, Secunderabad", template: "%s | Srishti Modular Systems" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#1b2a35", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}/opengraph-image.jpg`,
  email: site.email,
  telephone: "+919849007770",
  address: { "@type": "PostalAddress", streetAddress: "403A, 4th Floor, Amsri Classic, S.D. Road", addressLocality: "Secunderabad", postalCode: "500003", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={anek.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Opening />
        <Shell>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileBar />
        </Shell>
        <Cursor />
      </body>
    </html>
  );
}
