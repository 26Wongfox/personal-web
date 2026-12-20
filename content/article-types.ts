export const articleTypes = [
  { slug: "original", label: "原创文章", description: "基于个人工作和实践形成的判断。" },
  { slug: "growth", label: "增长分析", description: "用户路径、留存、转化和实验。" },
  { slug: "data-practice", label: "数据实践", description: "指标、埋点、分析模型和数据产品。" },
  { slug: "ai-practice", label: "AI 实践", description: "AI Agent、分析工作流和独立开发。" },
  { slug: "reading", label: "读书笔记", description: "阅读后的摘要、问题和个人判断。" },
  { slug: "learning", label: "学习笔记", description: "技术、工具和方法的学习记录。" },
] as const;
export type ArticleType = (typeof articleTypes)[number]["slug"];
