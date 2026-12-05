import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Plus_Jakarta_Sans } from "next/font/google";
import EditBridge from "@/components/EditBridge";
import { getSite } from "@/lib/cms";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteText, homePage } = await getSite();
  return {
    title: { default: homePage.seoTitle || siteText.siteName, template: `%s · ${siteText.siteName}` },
    description: homePage.seoDescription || siteText.siteDescription,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <EditBridge />
      </body>
    </html>
  );
}
