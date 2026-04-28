import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChatAI",
  description: "AI chat app with character personas (historical figures, business leaders), image generation, text writing assistant, web search, language learning tutor, and s",
  keywords: ["ChatAI", "mobile apps", "Australia", "FixerUppera", "StyleMySpace", "NovaSuperAgent"],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
    ],
  },
  openGraph: {
    title: "ChatAI",
    description: "Smart apps built with AI. Practical tools for everyday life, crafted in Australia.",
    type: "website",
    url: "https://www.kangablue.au",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
