import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAG STUDIO — Forward Deployed Engineering, IA y Software",
  description: "Diseñamos e implementamos soluciones de software, inteligencia artificial y automatización para resolver problemas reales de negocio. De la operación a producción.",
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "es_AR", siteName: "TAG STUDIO", title: "TAG STUDIO — Tecnología que funciona en el mundo real", description: "Forward Deployed Engineering. Software, IA y automatización desde el problema hasta producción." },
  twitter: { card: "summary", title: "TAG STUDIO — Forward Deployed Engineering, IA y Software" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
