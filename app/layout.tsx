import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sequence Memory Game | Test Your Memory",
  description: "Challenge your brain with this addictive sequence memory game. Watch the pattern, repeat it back, and see how far you can go! Features customizable grid sizes, speed settings, and beautiful glassmorphism design.",
  keywords: ["memory game", "sequence game", "brain training", "puzzle game", "simon game", "pattern memory"],
  authors: [{ name: "Henry Tolenaar" }],
  creator: "Henry Tolenaar",
  publisher: "Henry Tolenaar",
  robots: "index, follow",
  openGraph: {
    title: "Sequence Memory Game",
    description: "Challenge your brain with this addictive sequence memory game. Watch the pattern, repeat it back!",
    type: "website",
    locale: "en_US",
    siteName: "Sequence Memory Game",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sequence Memory Game",
    description: "Challenge your brain with this addictive sequence memory game!",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
