import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import AOSInit from "@/components/AOSInit";
import ViewTracker from "@/components/ViewTracker";
import { hero, site } from "@/data/content";
import "./globals.css";

// Poppins is not a variable font, so every weight the stylesheet uses is
// requested explicitly. `--font-poppins` is wired into globals.css.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Chhuon Phearak",
    "Electrical Engineer",
    "MEP Engineer",
    "MEP Design",
    "DIALux Evo",
    "ELV Systems",
    "AutoCAD",
    "Revit MEP",
    "BOQ",
    "Cost Estimation",
    "Phnom Penh",
    "Cambodia",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.title,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.photo,
        width: 640,
        height: 640,
        alt: hero.photoAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.photo],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `data-scroll-behavior` lets Next.js manage the CSS smooth scrolling
    // during navigation (required from Next.js 16 onwards).
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={poppins.variable}
    >
      <body>
        <AOSInit />
        <ViewTracker />
        {children}
      </body>
    </html>
  );
}
