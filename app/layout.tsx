import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Noumis Cakés",
  description: "Handcrafted cakes, puddings & desserts baked with love for every occasion. Taste the sweetness of happiness!",
  verification: {
    google: "Z8aKSLvCzeew_AQQaAYcVVaWIJuQ_nC8El2RiLTW8Vk", // paste ONLY the value from content=""
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
