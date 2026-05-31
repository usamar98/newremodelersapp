import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://corevixkitchenremodelers.com"),
  title: "Corevix Kitchen Remodelers | Premium Kitchen Remodeling",
  description:
    "Corevix Kitchen Remodelers provides premium kitchen remodeling, kitchen renovation, custom kitchen cabinets, cabinet refacing, countertop installation, and kitchen design consultation.",
  keywords: [
    "kitchen remodeling",
    "kitchen renovation",
    "kitchen remodeler",
    "custom kitchen cabinets",
    "countertop installation",
    "kitchen renovation contractor",
    "kitchen remodeling near me",
    "luxury kitchen remodel",
    "cabinet refacing",
    "kitchen design consultation"
  ],
  openGraph: {
    title: "Corevix Kitchen Remodelers",
    description:
      "Premium kitchen remodeling, custom cabinetry, countertops, lighting, flooring, and full renovation solutions for homeowners.",
    type: "website",
    images: [
      {
        url: "/images/corevix-hero-kitchen.png",
        width: 1536,
        height: 1024,
        alt: "Premium remodeled kitchen by Corevix Kitchen Remodelers"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
