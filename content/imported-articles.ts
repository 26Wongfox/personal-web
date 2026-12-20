import type { ArticleType } from "@/content/article-types";

export type ImportedArticle = {
  slug: string;
  title: string;
  type: ArticleType;
  date: string;
  excerpt: string;
  sourcePath: string;
  status: "published" | "review";
  sections: { heading: string; body: string }[];
};

export const importedArticles: ImportedArticle[] = [
  {
    slug: "path-analysis-starts-with-questions",
    title: "用户路径分析，先从问题选择模型",
    type: "growth",
    date: "2026-12-20",
    excerpt: "同样是用户行为数据，路径、漏斗和分群模型回答的是不同问题。先明确要判断什么，再选择分析模型。",
    sourcePath: "蚂蚁笔记/用户行为路径分析-场景.md",
    status: "published",
    sections: [
      { heading: "先区分四类问题", body: "用户从进入到离开经历了什么，适合观察整体路径；用户在哪一步流失，适合使用漏斗；用户偏离预设流程后去了哪里，需要继续追踪后续路径；不同渠道或人群的行为差异，则要结合分群维度比较路径。" },
      { heading: "模型选择应该服务于判断", body: "路径分析适合发现行为模式，漏斗分析适合定位转化损失，分群分析适合发现人群差异。把所有问题都交给同一种模型，会得到大量数据，却很难形成行动建议。" },
      { heading: "从分析回到产品动作", body: "找到异常路径后，下一步是解释它对用户意味着什么，再决定优化内容、调整入口、补充引导还是改变交易规则。分析结果只有连接到具体动作，才完成了诊断。" },
    ],
  },
  {
    slug: "growth-bottleneck-five-steps",
    title: "用数据破解用户增长瓶颈的五个步骤",
    type: "growth",
    date: "2026-12-20",
    excerpt: "从理解产品状态、拆解指标到实验复盘，建立一条可以反复使用的增长诊断路径。",
    sourcePath: "蚂蚁笔记/用数据破解用户增长瓶颈的五大策略.md",
    status: "published",
    sections: [
      { heading: "第一步：先了解产品状态", body: "先看 DAU、WAU、用户成熟度和增长加速度，判断问题发生在规模、频率还是人群结构。宏观指标用于定位方向，不能直接替代问题解释。" },
      { heading: "第二步：把指标拆成可行动的部分", body: "可以按用户使用习惯、生命周期或产品模块拆解关键指标。拆解后的指标要能对应到一个人群、一个场景或一个产品动作。" },
      { heading: "第三步：建立增长武器库并验证", body: "拉新、激活、留存、活跃和召回各自需要不同动作。每个动作都应记录目标人群、基准指标、实验设计和复盘结论，逐步形成可以复用的策略库。" },
    ],
  },
  {
    slug: "event-design-before-tracking",
    title: "埋点设计之前，先把业务问题说清楚",
    type: "data-practice",
    date: "2026-12-20",
    excerpt: "埋点不是把所有行为都记录下来，而是让业务问题、指标和数据采集之间建立清晰映射。",
    sourcePath: "蚂蚁笔记/事件设计教程.md",
    status: "published",
    sections: [
      { heading: "从问题到指标，再到事件", body: "事件设计的起点不是页面，而是要回答的业务问题。先定义指标和判断标准，再决定需要采集哪些事件、事件属性和用户属性。" },
      { heading: "避免数据过载", body: "所有地方都埋点会带来开发成本、口径混乱和分析噪声。有限资源下，优先覆盖核心路径和关键决策点，并为每个事件写清触发时机、属性定义和枚举范围。" },
      { heading: "让文档能够被开发执行", body: "一份好的埋点文档要让产品、分析和研发对同一事件有相同理解。字段命名、数据类型、必填条件和异常情况都应可检查，减少上线后的返工。" },
    ],
  },
  {
    slug: "retention-is-a-behavior-system",
    title: "留存分析要找到用户持续使用的行为",
    type: "growth",
    date: "2026-12-20",
    excerpt: "留存不是一个单独的比例，而是一套围绕核心行为、使用周期和生命周期阶段的分析系统。",
    sourcePath: "蚂蚁笔记/留存增长.md",
    status: "published",
    sections: [
      { heading: "先定义什么叫回来", body: "不同产品的使用频率不同，日留存、周留存和月留存回答的问题不同。确定使用周期后，再定义核心行为，留存曲线才有业务含义。" },
      { heading: "区分新用户、老用户和召回用户", body: "新用户留存关注 onboarding 和价值发现，老用户留存关注习惯和价值持续，召回用户关注回归后的再次使用。不同阶段需要不同的诊断指标和策略。" },
      { heading: "从相关行为寻找机会", body: "通过行为分群、路径和漏斗比较不同用户群，寻找与持续使用相关的行为，再用实验验证它是否真的能改善留存。相关性是线索，实验才是判断。" },
    ],
  },
  {
    slug: "analysis-methodology-notes",
    title: "把问题驱动变成分析工作的基本方法",
    type: "original",
    date: "2026-12-20",
    excerpt: "从问题出发、用数据减少不确定性、把结论落到动作，是我在工作中持续保留的一组方法。",
    sourcePath: "蚂蚁笔记/方法论.md",
    status: "published",
    sections: [
      { heading: "数据的价值是减少不确定性", body: "数据不是结论的装饰，而是帮助团队更准确地理解现状、比较选择和承担决策后果。分析工作的起点是把模糊的问题变成可以观察和验证的判断。" },
      { heading: "问题驱动，而不是报表驱动", body: "遇到问题时先正面定义它：影响谁、发生在哪个环节、有哪些可能原因、什么证据能区分这些原因。这样可以减少无目标取数，也能让沟通更聚焦。" },
      { heading: "结论需要回到行动", body: "分析结束后要明确下一步动作、负责人、验证指标和复盘时间。只有能够改变行动的分析，才真正完成了从数据到业务价值的转换。" },
    ],
  },
  {
    slug: "ab-testing-terms-and-plan",
    title: "A/B 测试不是按钮，先写清实验计划",
    type: "data-practice",
    date: "2026-12-20",
    excerpt: "从假设、指标、分组和统计判断开始设计实验，避免把一次结果误读成增长结论。",
    sourcePath: "蚂蚁笔记/A_B测试.md",
    status: "published",
    sections: [
      { heading: "先写假设和一个主要指标", body: "实验要回答一个明确问题。主要指标用于判断目标是否达成，护栏指标用于观察副作用；指标过多会让结论失去重点。" },
      { heading: "分组、基准和观察窗口要提前确定", body: "实验开始后再调整口径，会让结果难以解释。应在实验前确定目标人群、对照方式、基准值、观察周期和停止条件。" },
      { heading: "统计显著不等于业务成功", body: "p 值、置信区间和统计功效帮助我们判断结果的不确定性，业务还要考虑效应大小、成本、长期影响和能否稳定复现。" },
    ],
  },
];
