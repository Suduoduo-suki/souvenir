import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Souvenir — 小纪念品",
  description: "和朋友一起记录美好瞬间的共享回忆空间",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
