import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";

import "./globals.css";

export const metadata: Metadata = {
  title: "Flavorly | Recipes for home cooks",
  description: "Discover simple recipes from home kitchens.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}