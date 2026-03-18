import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "VANTA | 高端个人品牌网站",
    template: "%s | VANTA",
  },
  description: "专业、极简、高质感的个人品牌展示网站 - 定制官网、小程序与 App 开发，兼顾视觉、交互、性能与商业表达",
  keywords: ["个人品牌", "作品集", "高端设计", "极简主义", "定制开发", "官网", "小程序", "App"],
  authors: [{ name: "VANTA" }],
  creator: "VANTA",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://vanta.com",
    siteName: "VANTA",
    title: "VANTA | 高端个人品牌网站",
    description: "专业、极简、高质感的个人品牌展示网站 - 定制官网、小程序与 App 开发",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VANTA - 高端个人品牌网站",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VANTA | 高端个人品牌网站",
    description: "专业、极简、高质感的个人品牌展示网站",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://vanta.com"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
