import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarberGrowth — Marketing Digital para Barbearias",
  description: "Plataforma exclusiva de marketing digital para barbearias.",
  keywords: "marketing digital barbearia, google ads barbearia, seo barbearia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
