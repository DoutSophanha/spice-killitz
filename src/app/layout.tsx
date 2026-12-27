import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Agrumea Farm | Jams, pestos and flavours of Sicily",
  description:
    "Sicilian artisanal jams, marmalades, pestos, spreadable creams, citrus fruits and dried fruit from Agrumea Farm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScroll>
          <div className="site-app-root">
            <SiteHeader />
            <div className="site-shell">
              <main id="site-main">{children}</main>
            </div>
            <PageTransition />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
