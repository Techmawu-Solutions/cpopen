import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { I18nRuntime } from "@/components/open/i18n-runtime";
import "./globals.css";

// The same formal typefaces as Katon360 Classroom: a serif for headings, a sans-serif for reading.
const serif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin", "latin-ext"] });
const sans = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Katon360 Classroom Open — learn what you need, prove what you can do",
  description: "Prototype of Katon360 Classroom Open, the outcome-first global learning platform.",
};

export const viewport: Viewport = { themeColor: "#f7f3ec" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Toaster position="bottom-center" />
        <I18nRuntime />
      </body>
    </html>
  );
}
