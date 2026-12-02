import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { APP } from "@/config/app";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${APP.name} | ${APP.company}`,
  description: APP.headline,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
