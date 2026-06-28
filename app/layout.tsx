import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";
import MouseGlow from "@/components/MouseGlow";
import MouseSparkles from "@/components/MouseSparkles";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "魏文杰｜人工智能专业个人简历展示网站",
  description:
    "魏文杰，桂林理工大学人工智能专业本科生，专业排名1/91，国家奖学金获得者，国家级大学生创新训练计划项目负责人，拥有机器人、计算机视觉、数据建模与软件系统开发经历。",
  keywords: [
    "魏文杰",
    "个人简历",
    "人工智能",
    "桂林理工大学",
    "Artificial Intelligence",
    "Computer Vision",
    "机器人控制",
    "数据建模",
    "获奖证书",
    "软件著作权",
  ],
  authors: [{ name: "Wenjie Wei" }],
  creator: "Wenjie Wei",
  openGraph: {
    title: "魏文杰｜人工智能专业个人简历展示网站",
    description:
      "魏文杰个人简历展示网站，展示教育背景、项目经历、获奖证书、软件著作权和简历 PDF。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/jsm-logo.png" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <MouseGlow />
          <MouseSparkles />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
