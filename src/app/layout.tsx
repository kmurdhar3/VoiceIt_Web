import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voicit — Speak It. Perfect It. Share It.",
  description: "Voicit turns your voice into polished, shareable text in seconds. Real-time transcription, AI-powered correction, and one-tap sharing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ margin: 0, padding: 0, background: "#000" }}>
        {children}
      </body>
    </html>
  );
}
