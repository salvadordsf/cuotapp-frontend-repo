import type { Metadata } from "next";

import GlobalProviders from "./provider";
import "@/src/styles/globals.css";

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
      <body className="min-h-screen antialiased">
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
