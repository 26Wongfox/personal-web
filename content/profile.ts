export const profile = {
  name: "黄智宽",
  title: "数据分析与 AI 产品实践者",
  shortBio: "用数据诊断业务，用 AI 把分析经验变成可复用的工作流。",
  location: "深圳",
  github: "https://github.com/26Wongfox",
  email: "zhikuan.kuan@gmail.com",
  capabilities: ["用户增长与生命周期", "业务诊断与实验评估", "指标体系与数据产品", "AI 数据分析 Agent"],
};

export const experiences = [
  { company: "OTT 大屏业务", role: "数据分析师", period: "2025.04 — 至今", domain: "OTT 大屏", summary: "负责设备活跃、内容路径和 AI 数据分析 Agent 能力建设。", highlights: ["搭建设备活跃分析体系，围绕开机—发现—起播路径定位增长瓶颈。", "结构化历史业务数据、指标口径和分析框架，支持常规取数自动化。"] },
  { company: "金融信用卡业务", role: "客户管理岗（增长方向）", period: "2024.01 — 2025.02", domain: "金融增长", summary: "围绕销卡预警、客户价值分层和交易促活设计增长策略。", highlights: ["协同算法与客服建立分层挽留机制。", "推动问题卡产品治理并评估挽留后的交易表现。"] },
  { company: "健身 O2O 业务", role: "高级数据分析师", period: "2022.08 — 2023.12", domain: "健身 O2O", summary: "建立会员生命周期和门店经营分析框架，支持精细化运营。", highlights: ["围绕活跃、价值、流失和续费构建会员健康度指标。", "结合课程需求预测和亏损预警支持门店经营决策。"] },
  { company: "消费电子业务", role: "数据分析师", period: "2019.10 — 2022.08", domain: "消费电子", summary: "参与快应用生态、OS 体验度量和广告策略实验。", highlights: ["用多维指标建立应用评分与分级激励体系。", "基于 HEART 框架建立内置应用体验评价体系。"] },
  { company: "汽车内容平台", role: "数据分析师", period: "2017.08 — 2019.09", domain: "内容平台", summary: "负责推荐策略、用户增长和内容平台指标体系。", highlights: ["扩展推荐召回策略并设计重排业务规则。", "推动埋点规范、北极星指标和企业 BI 看板建设。"] },
  { company: "市场研究业务", role: "数据分析师", period: "2014.07 — 2017.07", domain: "市场研究", summary: "开展消费者研究、问卷设计和研究报告交付。", highlights: ["面向快消、零售及民生领域完成市场调查与消费者研究。", "参与在线调查工具、用户库和问卷量表设计。"] },
];

export const projects = [
  { slug: "voice-assistant-growth", title: "智能语音助手渗透率与留存优化", company: "OTT 大屏业务", tag: "AI 产品增长", summary: "拆解功能触达、主动调用、意图理解、任务执行和持续使用路径，寻找语音助手增长机会。", outcomes: ["搭建语音使用行为分析框架", "围绕首次使用和识别失败设计体验优化", "语音功能使用设备渗透率由 25% 提升至 33%，第 7 日留存率提升 8 个百分点"] },
  { slug: "card-retention", title: "信用卡销卡风险识别与分层经营", company: "金融信用卡业务", tag: "客户经营", summary: "定义交易与用卡特征，协同算法识别销卡风险，并将结果应用于客服话术和权益策略。", outcomes: ["定义 30 余项风险特征与指标口径", "建立客户价值和销卡原因分层", "挽留后客户交易活跃率提升 3.1 个百分点"] },
  { slug: "member-lifecycle", title: "会员生命周期经营与权益实验", company: "健身 O2O 业务", tag: "增长实验", summary: "围绕会员早期激活、连续未上课和等级提升设计分层触达与实验评估。", outcomes: ["识别新手期流失机会", "设计三阶段自动化召回流程", "短信点击率由 1.3% 提升至 3.2%，优惠券核销率提升 9 个百分点"] },
];

export const articles = [
  { slug: "ai-analysis-agent-notes", type: "ai-practice", title: "把数据分析经验变成 AI Agent 的几个问题", category: "AI 实践", date: "2026-12-20", excerpt: "从指标口径、业务上下文和结果验证三个角度记录分析 Agent 的建设思考。" },
  { slug: "growth-diagnosis-framework", type: "growth", title: "增长诊断先从用户路径开始", category: "增长分析", date: "2026-12-20", excerpt: "如何把活跃波动拆成可观察、可归因、可行动的问题。" },
];
