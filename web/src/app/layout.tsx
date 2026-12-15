import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoreProvider } from "@/store/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "bitMimo Academy: learn to code", template: "%s | bitMimo Academy" },
  description:
    "Learn JavaScript, Python, SQL and more, one lesson at a time, and follow a career path from Frontend to Security Engineer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600;700&family=VT323&display=swap"
        />
      </head>
      <body>
        <StoreProvider>
          <div className="shell raised">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
