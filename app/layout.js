import { Google_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const siteFont = Google_Sans({
  variable: "--font-site",
  subsets: ["latin"],
  weight: "variable",
  adjustFontFallback: false,
});

export const metadata = {
  title: "Tinos3 Website",
  description: "a new gen of tinos is tinos, this page is the new gen Tinos3 website.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${siteFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
      <Analytics/>
      <SpeedInsights/>
    </html>
  );
}
