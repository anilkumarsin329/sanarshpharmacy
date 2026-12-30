import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TabBar, Toast } from "@/components/chrome";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Suspense } from "react";

const head = Red_Hat_Display({ variable: "--font-head", subsets: ["latin", "latin-ext"] });
const body = Red_Hat_Text({ variable: "--font-body", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: { default: "Sanarsh Pharmacy | Your trusted online pharmacy", template: "%s | Sanarsh Pharmacy" },
  description: "Medicines, vitamins, Ayurveda, skin care and health devices, with prescriptions checked by a pharmacist and delivery to your door.",
};
export const viewport: Viewport = { themeColor: "#043f3c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${head.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col pb-[68px] lg:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-sun focus:px-5 focus:py-3 focus:font-bold">Skip to content</a>
        <Suspense><SmoothScroll /></Suspense>
        <Header />
        <div id="main" className="flex-1">{children}</div>
        <Footer />
        <TabBar />
        <Toast />
      </body>
    </html>
  );
}
