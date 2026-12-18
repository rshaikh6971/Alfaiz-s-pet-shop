import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAWCRAFT Atelier — 3D Boutique Pet Shop, Nutrition & Spa Studio",
  description:
    "Celebrating 7+ years of crafting joyful companionship. Explore interactive 3D pet companions, vet-curated organic nutrition, artisanal accessories, and hydro-spa grooming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-cream text-ink antialiased selection:bg-coral/20 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
