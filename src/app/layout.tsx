import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Cybabot - Turn Any Trading Strategy Into An Automated Bot",
  description: "Cybabot: The ultimate agentic AI trading bot builder. Describe your strategy in plain English, and our 5-agent AI system will research, backtest, and deploy it automatically.",
  keywords: ["AI trading bot", "algorithmic trading", "trading automation", "backtesting", "trading strategy", "quantitative trading", "AI agents"],
  authors: [{ name: "Cybabot Team" }],
  openGraph: {
    title: "Cybabot - AI Trading Bot Builder",
    description: "Turn any trading strategy into a fully automated bot. Just explain your idea in plain English.",
    type: "website",
    locale: "en_US",
    siteName: "Cybabot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybabot - AI Trading Bot Builder",
    description: "Turn any trading strategy into a fully automated bot",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        inter.variable,
        jetbrains.variable,
        spaceGrotesk.variable
      )}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
