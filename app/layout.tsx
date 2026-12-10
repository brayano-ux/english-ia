import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorker } from "@/components/ServiceWorker";

export const metadata: Metadata = {
  title: "Afrikenglish",
  description:
    "Apprends l'anglais en conversation avec Ama, ta tutrice IA, dans des situations de la vie en Afrique : marché, taxi, entretien d'embauche, oral du BAC...",
  manifest: "/manifest.webmanifest",
  applicationName: "Afrikenglish",
  appleWebApp: { capable: true, title: "Afrikenglish", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icons/icon-192.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="app">{children}</div>
        <ServiceWorker />
      </body>
    </html>
  );
}
