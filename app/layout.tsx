import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "BioPaper AI | 生命科学文献阅读助手",
  description: "面向生命科学研究者的 AI 文献阅读助手，支持结构化摘要、Citation 问答、关键实体提取和 Markdown 导出。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
