import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import FloatingChat from "@/components/FloatingChat";

const inter = Inter({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-modern"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-elegant"
});

export const metadata: Metadata = {
  title: "Stitch | Premium Tailoring Service",
  description: "Bespoke tailoring at your doorstep. Professional measurements, luxury fabrics, and elegant designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <StoreProvider>
          {children}
          <FloatingChat />
        </StoreProvider>
      </body>
    </html>
  );
}
