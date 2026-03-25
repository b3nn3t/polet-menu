import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "ПОЛЁТ | QR Menu",
  description: "Премиальное меню ресторана ПОЛЁТ",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ПОЛЁТ",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.className} antialiased selection:bg-red-100 selection:text-red-600`}>
        {children}
      </body>
    </html>
  );
}
