import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PeeWeeDogs 🌭 — the wieniest website on the web",
  description:
    "A cool, quirky shrine to dachshunds. Browse the Hall of Fame, gawk at real wieners spotted in the wild, and dress up YOUR dachshund in a fancy AI costume!",
  openGraph: {
    title: "PeeWeeDogs 🌭",
    description:
      "Dress up your dachshund in a fancy AI costume. The wieniest website on the web.",
    type: "website",
  },
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌭</text></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#ff00cc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
