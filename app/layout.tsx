import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";
import PricingSection from "@/components/pricing/PricingSection";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RecipeHub — Discover & Cook Amazing Recipes",
    template: "%s | RecipeHub",
  },
  description:
    "Browse, search, and save thousands of delicious recipes from cuisines around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" 
      data-scroll-behavior="smooth" 
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-stone-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <PricingSection />
        <Footer />
      </body>
    </html>
  );
}
