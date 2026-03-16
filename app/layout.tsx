import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "CSP DailyReady | Self-Audit & Compliance",
  description: "Daily self-audit and compliance readiness app for CSP operators. Built by Eko India Financial Services.",
  openGraph: {
    title: "CSP DailyReady",
    description: "Be audit-ready every day, not just once a month",
    siteName: "CSP DailyReady by Eko",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0D1B3E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0D1B3E" }}>
        {children}
      </body>
    </html>
  );
}
