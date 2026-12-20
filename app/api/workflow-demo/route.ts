import { z } from "zod";

const ideaSchema = z.object({ title: z.string().trim().min(1).max(80) });
const demoIdeas = [{ id: "idea-1", title: "把数据分析问题变成可执行的 AI 工作流", status: "想法" }];

export async function GET() {
  return Response.json({ data: demoIdeas });
}

export async function POST(request: Request) {
  const parsed = ideaSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "title 必须是 1-80 个字符" }, { status: 400 });
  return Response.json({ data: { id: "idea-new", title: parsed.data.title, status: "想法" } }, { status: 201 });
}
