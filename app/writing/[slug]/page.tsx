import Link from "next/link";
import { notFound } from "next/navigation";
import { articleBodies } from "@/content/articles";
export function generateStaticParams() { return Object.keys(articleBodies).map((slug) => ({ slug })); }
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const article = articleBodies[slug as keyof typeof articleBodies]; if (!article) notFound(); return <main className="mx-auto max-w-3xl px-5 py-20"><Link href="/writing" className="text-sm text-[#77796f]">← 返回文章列表</Link><p className="mt-12 text-sm text-[#d66b3d]">{article.category} · {article.date}</p><h1 className="mt-3 font-serif text-5xl leading-tight">{article.title}</h1><div className="mt-14 space-y-10">{article.sections.map((section) => <section key={section.heading}><h2 className="font-serif text-2xl">{section.heading}</h2><p className="mt-4 text-lg leading-8 text-[#5f625b]">{section.body}</p></section>)}</div></main>; }
