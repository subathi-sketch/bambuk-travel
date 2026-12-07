import type { Metadata } from "next";
import "./globals.css";
import "../components/sites/bambuk/styles/tokens.css";
import "../components/sites/bambuk/styles/header-footer.css";
import "../components/sites/bambuk/styles/sections.css";
import "../components/sites/bambuk/styles/subpages.css";
import "../components/sites/bambuk/styles/overlays.css";

export const metadata: Metadata = {
  title: "Bambuk Travel — Boutique Eco-Tourism & Curated Expeditions",
  description:
    "Real travel begins with wonder. Bambuk Travel curates sustainable journeys, mountain retreats, and cultural expeditions worldwide.",
  icons: {
    icon: [
      { url: "/sites/bambuk/meta/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/sites/bambuk/meta/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/sites/bambuk/meta/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-ignore-reduced-motion="true" suppressHydrationWarning>
      <body className="font-inter-var antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
