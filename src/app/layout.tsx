import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bricolage = localFont({
  src: "../fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const plexSans = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Ordanav · Security awareness, governance and management platform",
  description:
    "Ordanav brings your IT controls audit, security awareness training, phishing reports, governance, incidents, risks and continuity into one platform, with a board report that's always current. Reviewed by SolvvSpace.",
  openGraph: {
    title: "Ordanav · Security awareness, governance and management platform",
    description: "Know where your organisation stands, and show it to anyone who asks.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef1f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${plexSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
