import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Playfair_Display,
  Inter_Tight,
  Dancing_Script,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "../components/editorial/SiteHeader";
import { StadiumPulseButton } from "../components/editorial/StadiumPulseButton";

const displayFont = Barlow_Condensed({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cursiveFont = Dancing_Script({
  variable: "--font-cursive-face",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "VIRAT KOHLI — THE CHRONICLE (2008–2026)",
  description:
    "An interactive editorial monograph chronicling Virat Kohli's complete International and IPL legacy as of December 2026 — 28,601 international runs, 86 centuries, 55 ODI hundreds, and 9,336 IPL runs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${displayFont.variable} ${playfair.variable} ${interTight.variable} ${cursiveFont.variable} antialiased`}
      >
        <SiteHeader />
        {children}
        <StadiumPulseButton />
      </body>
    </html>
  );
}
