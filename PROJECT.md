# 个人专业品牌网站项目

## 定位

面向招聘者、业务负责人、产品经理和数据/AI 同行，展示黄智宽在用户增长、业务诊断、数据产品和 AI 数据分析 Agent 方面的真实经验，让访问者在 60 秒内理解专业价值，并能继续查看案例和文章。

## 成功标准

- 首页首屏清晰说明专业定位和核心能力。
- 访客可以查看经历、案例、文章入口和联系路径。
- 内容来自可核对的个人简历，公开内容经过隐私审查。
- 桌面端和移动端核心页面可用，SEO 基础配置完整。
- 内容通过 Markdown/TypeScript 数据文件维护，不依赖后台登录即可发布。

## 技术决策

保留 GitHub 仓库 `26Wongfox/personal-web` 的 remote 和历史，把原 Flask Hello World 迁移到已验证的 Next.js App Router 模板。理由是当前工作流、Doctor、Vitest、Playwright、Tailwind 和 Vercel 路径已经在模板中验证，适合后续快速迭代；Flask 原始代码只提供最小占位页面。

## 公开边界

简历中的邮箱、手机号和当前雇主细节属于个人信息。网站不公开公司名称和手机号；项目结果可以公开；联系页面公开邮箱和 GitHub 链接。项目指标按简历原文整理，网站文案不新增未经确认的结论。

## Phase 0 现状结论

原仓库是 Flask 3.1 Hello World，只有 `app.py`、`requirements.txt` 和 README，没有可复用页面、测试或内容模型。当前项目已迁移到 Next.js 15 + TypeScript + Tailwind + Vitest + Playwright，Git remote 保留为 `https://github.com/26Wongfox/personal-web.git`。
