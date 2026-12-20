import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
export const metadata: Metadata = { title: { default: "黄智宽｜数据分析与 AI 产品实践者", template: "%s｜黄智宽" }, description: "黄智宽的个人专业品牌网站：用户增长、业务诊断、数据产品与 AI 数据分析 Agent。", metadataBase: new URL("https://personal-website-eight-gamma-62.vercel.app") };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="zh-CN"><body><Nav />{children}<footer className="mx-auto mt-20 flex max-w-6xl justify-between border-t border-[#d8d2c5] px-5 py-8 text-sm text-[#77796f]"><span>© {new Date().getFullYear()} Wongfox</span><span>数据 · 增长 · AI</span></footer></body></html>; }
