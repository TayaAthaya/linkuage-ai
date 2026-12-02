import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Linkuage — Speak casually. Sound professionally.",
  description:
    "Ubah draf bahasa sehari-hari, slang, atau campuran Indonesia–Inggris menjadi komunikasi profesional untuk email kerja, pesan dosen, LinkedIn, dan organisasi tanpa mengubah fakta.",
  keywords: [
    "language style transfer",
    "rewrite profesional",
    "chat dosen sopan",
    "email kerja profesional",
    "linkedin post rewriter",
    "linkuage",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
