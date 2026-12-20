import { ArticleBrowser } from "@/components/article-browser";
import { importedArticles } from "@/content/imported-articles";
import { articles } from "@/content/profile";
const typeLabels: Record<string, string> = { "ai-practice": "AI 实践", growth: "增长分析" };
export default function WritingPage() { const allArticles = [...articles.map((article) => ({ ...article, type: typeLabels[article.type] ? article.type : "original" })), ...importedArticles.filter((article) => article.status === "published")]; return <main className="mx-auto max-w-4xl px-5 py-20"><p className="text-sm text-[#d66b3d]">Writing</p><h1 className="mt-3 font-serif text-5xl">文章与思考</h1><p className="mt-6 text-lg leading-8 text-[#5f625b]">从工作方法、增长分析、数据实践到 AI Agent，记录可复用的判断和实践。</p><ArticleBrowser articles={allArticles} /></main>; }
