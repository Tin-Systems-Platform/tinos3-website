import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata = {
  title: "Tinos3 Website",
  description: "a new gen of tinos is tinos, this page is the new gen Tinos3 website.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
      <Analytics/>
      <SpeedInsights/>
    </html>
  );
}
