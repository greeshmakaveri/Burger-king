import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import AmbianceToggle from "@/components/AmbianceToggle";
import Chatbox from "@/components/Chatbox";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Retro Reel Cafe | Sip Stories, Taste Nostalgia",
  description: "Experience cinematic vintage aesthetics combined with premium coffee at Retro Reel Cafe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen flex flex-col`}>
        <div className="film-grain"></div>
        <CursorGlow />
        <AmbianceToggle />
        <Chatbox />
        {children}
      </body>
    </html>
  );
}
