import type { Metadata } from "next";
import "./globals.css";

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Bill Clipford Maata | Graphic Designer & Digital Creative",
  description:
    "Explore the creative portfolio of Bill Clipford Maata, showcasing graphic design, print design, branding, digital marketing, and visual communication.",
  applicationName: "Bill Clipford Maata Portfolio",
  openGraph: {
    title: "Bill Clipford Maata | Graphic Designer & Digital Creative",
    description:
      "Thoughtful visual design for digital and print, with clarity and purpose.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bill Clipford Maata | Graphic Designer & Digital Creative",
    description:
      "Thoughtful visual design for digital and print, with clarity and purpose.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
