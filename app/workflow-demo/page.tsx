"use client";

import { FormEvent, useEffect, useState } from "react";

type Idea = { id: string; title: string; status: string };

export default function WorkflowDemoPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("加载中…");

  useEffect(() => {
    fetch("/api/workflow-demo").then((response) => response.json()).then((body) => {
      setIdeas(body.data);
      setMessage("已加载");
    }).catch(() => setMessage("加载失败"));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/workflow-demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title }) });
    const body = await response.json();
    if (!response.ok) { setMessage(body.error); return; }
    setIdeas((current) => [...current, body.data]);
    setTitle("");
    setMessage("已创建");
  }

  return <main className="mx-auto max-w-3xl px-6 py-16"><p className="text-sm font-semibold text-blue-600">Workflow 实战样例</p><h1 className="mt-2 text-3xl font-bold">Idea Board</h1><p className="mt-3 text-slate-600">这个小功能演示从需求、技术设计、任务拆解到页面、API、校验和 E2E 的完整闭环。</p><form onSubmit={submit} className="mt-8 flex gap-3"><input aria-label="idea title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="写下一个产品想法" className="flex-1 rounded-lg border border-slate-300 px-4 py-3" /><button className="rounded-lg bg-blue-600 px-4 py-3 font-medium text-white">添加</button></form><p role="status" className="mt-3 text-sm text-slate-500">{message}</p><ul className="mt-8 space-y-3">{ideas.map((idea) => <li key={idea.id} className="rounded-lg border border-slate-200 p-4"><div className="flex items-center justify-between"><span>{idea.title}</span><span className="text-sm text-slate-500">{idea.status}</span></div></li>)}</ul></main>;
}
