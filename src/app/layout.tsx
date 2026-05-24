import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satyam Tiwari — Founder, Builder",
  description:
    "Satyam Tiwari is a biotech student and founder building products at the intersection of healthcare, software, and venture creation.",
  openGraph: {
    title: "Satyam Tiwari — Founder, Builder",
    description:
      "Biotech student and founder building at the intersection of healthcare and technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="noise-overlay">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
