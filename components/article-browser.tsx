"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { articleTypes } from "@/content/article-types";

type ArticleCard = { slug: string; title: string; type: string; date: string; excerpt: string };
export function ArticleBrowser({ articles }: { articles: ArticleCard[] }) {
  const [selected, setSelected] = useState("all");
  const labelFor = (slug: string) => articleTypes.find((type) => type.slug === slug)?.label ?? slug;
  const filtered = useMemo(() => selected === "all" ? articles : articles.filter((article) => article.type === selected), [articles, selected]);
  return <><div className="mt-10 flex flex-wrap gap-2"><button onClick={() => setSelected("all")} className={`rounded-full px-4 py-2 text-sm ${selected === "all" ? "bg-[#171916] text-white" : "border border-[#d8d2c5]"}`}>全部</button>{articleTypes.map((type) => <button key={type.slug} onClick={() => setSelected(type.slug)} className={`rounded-full px-4 py-2 text-sm ${selected === type.slug ? "bg-[#171916] text-white" : "border border-[#d8d2c5]"}`}>{type.label}</button>)}</div><div className="mt-8 divide-y divide-[#d8d2c5]">{filtered.map((article) => <Link href={`/writing/${article.slug}` as never} className="block py-7 transition hover:text-[#d66b3d]" key={article.slug}><p className="text-xs text-[#d66b3d]">{labelFor(article.type)} · {article.date}</p><h2 className="mt-3 font-serif text-2xl">{article.title}</h2><p className="mt-3 text-[#5f625b]">{article.excerpt}</p></Link>)}{filtered.length === 0 && <p className="py-8 text-[#77796f]">这个类型还没有公开文章。</p>}</div></>;
}
