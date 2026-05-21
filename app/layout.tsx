import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valley Ridge SOP Hub",
  description: "Client onboarding and lead management service-preference portal."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
