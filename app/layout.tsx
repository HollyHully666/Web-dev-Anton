import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Веб-разработчик | Премиум сайты для бизнеса",
  description: "Создаю сайты-визитки и лендинги, которые превращают посетителей в клиентов. Современный дизайн, высокая конверсия, результат за 7 дней.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
