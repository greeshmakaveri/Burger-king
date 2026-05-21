import type { Metadata } from "next";
import { Poppins, Bebas_Neue } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import AIPopup from "@/components/ui/AIPopup";
import OrderTrackingSimulation from "@/components/ui/OrderTrackingSimulation";

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"], 
  variable: "--font-poppins" 
});
const bebas = Bebas_Neue({ 
  weight: '400',
  subsets: ["latin"], 
  variable: "--font-bebas-neue" 
});

import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "BurgerLab | Crafted for Cravings",
  description: "A premium modern burger experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${poppins.variable} ${bebas.variable} antialiased min-h-screen flex flex-col bg-black text-[#F5F5F5]`}>
        <CartProvider>
          <CustomCursor />
          <AIPopup />
          <OrderTrackingSimulation />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
