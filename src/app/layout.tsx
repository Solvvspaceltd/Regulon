import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ordanav · Security awareness, governance and management platform",
  description:
    "Security awareness, governance and management platform: IT controls audit, security awareness training, phishing defence, governance, incident response and business continuity. Delivered by SolvvSpace.",
  openGraph: {
    title: "Ordanav · Security awareness, governance and management platform",
    description: "IT controls audit, security awareness training, phishing defence, governance, incident response and business continuity.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef1f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
