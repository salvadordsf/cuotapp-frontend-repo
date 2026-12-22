import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import GlobalProviders from "./provider";
import "@/src/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cuotapp | Organizá tus finanzas",
    template: "%s | Cuotapp",
  },
  description:
    "Organizá tus tarjetas, compras, cuotas y gastos mensuales en un solo lugar. Compartí tus finanzas con Cuotapp.",
  applicationName: "Cuotapp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans antialiased`}
      >
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
