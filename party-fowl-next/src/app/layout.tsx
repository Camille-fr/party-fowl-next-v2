import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { buildSeo } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ashwoodCondensed = localFont({
  src: "../../public/assets/legacy/header/fonts/ashwood-condensed-regular.ttf",
  variable: "--font-ashwood-condensed",
  display: "swap",
});

const ashwoodExtra = localFont({
  src: "../../public/assets/legacy/header/fonts/ashwood-extra-bold-regular.ttf",
  variable: "--font-ashwood-extra",
  display: "swap",
});

const newslab = localFont({
  src: "../../public/assets/legacy/header/fonts/newslab-regular.otf",
  variable: "--font-newslab",
  display: "swap",
});

const adrenaline = localFont({
  src: "../../public/assets/legacy/header/fonts/adrenaline-regular.otf",
  variable: "--font-adrenaline",
  display: "swap",
});

const bartender = localFont({
  src: "../../public/assets/legacy/header/fonts/bartender-bold-sans-letterpress.ttf",
  variable: "--font-bartender",
  display: "swap",
});

const buttergone = localFont({
  src: "../../public/assets/legacy/footer/fonts/buttergone-regular.otf",
  variable: "--font-buttergone",
  display: "swap",
});

const seo = buildSeo();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ashwoodCondensed.variable} ${ashwoodExtra.variable} ${newslab.variable} ${adrenaline.variable} ${bartender.variable} ${buttergone.variable} antialiased bg-zinc-950 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 overflow-x-hidden`}
      >
        <div className="flex min-h-screen flex-col overflow-x-hidden">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
