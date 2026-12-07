import type { Metadata } from "next";
import { Big_Shoulders, Space_Mono } from "next/font/google";
import { ChatWidget } from "./components/ChatWidget";
import { Footer } from "./components/Footer";
import { NavBar } from "./components/NavBar";
import { ReserveProvider } from "./components/ReserveProvider";
import { ToastProvider } from "./components/ToastProvider";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
  // next/font has no fallback metrics for Big Shoulders; the theme's font stack supplies the fallback.
  adjustFontFallback: false,
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Brew & Co | Neighborhood coffee in Brooklyn",
    template: "%s | Brew & Co",
  },
  description:
    "A neighborhood café in Carroll Gardens, Brooklyn. Specialty coffee, pastries baked every morning, light lunches, open mic on Fridays and coffee tastings on Saturdays.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <ToastProvider>
          <ReserveProvider>
            <div data-tone="oat">
              <NavBar />
            </div>
            <main className="flex-1">{children}</main>
            <Footer />
            <ChatWidget />
          </ReserveProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
