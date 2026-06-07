import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "Aishwarya Signature Sofa",
  description: "Comfort, perfected. Handcrafted luxury furniture, engineered for modern living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-[#050505] text-white/90">
        <Preloader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
