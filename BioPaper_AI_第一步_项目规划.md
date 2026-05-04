# BioPaper AI 第一步：项目规划说明文档

## 0. 文档目的

本文档是 BioPaper AI 项目的第一步说明文档，用于在正式编码前明确产品定位、MVP 范围、技术架构、页面结构、数据流、目录结构和开发里程碑。

BioPaper AI 的目标不是一开始做一个复杂的大而全科研平台，而是先完成一个清晰、可部署、可展示、适合初学者逐步完成的 AI 文献阅读 MVP。

第一版核心目标：

> 用户上传一篇英文生物学论文 PDF，系统自动解析论文内容，生成带原文引用来源的中文结构化阅读卡片，并支持基于论文原文的引用式问答。

---

## 1. 产品定位

BioPaper AI 是一个面向生命科学研究者的 AI 文献阅读助手。

它解决的是英文生物学论文阅读门槛高、重点提取慢、AI 摘要不可追溯的问题。系统通过 PDF 解析、文本切分、向量检索和大语言模型生成能力，将英文论文转化为中文结构化阅读卡片，并在关键结论和问答结果中附带页码、段落编号或原文片段。

产品关键词：

- AI 文献阅读助手
- 生命科学垂直场景
- 英文论文中文解读
- 结构化阅读卡片
- Citation-first 引用优先
- RAG 检索增强问答
- Vercel 可部署项目

---

## 2. 目标用户

| 用户类型 | 典型需求 |
| --- | --- |
| 生物学本科生 / 研究生 | 快速理解英文论文，降低阅读门槛 |
| 湿实验研究者 | 快速判断论文是否值得精读 |
| 医学 / 药学 / 生信研究者 | 提取疾病、基因、蛋白、通路和实验方法 |
| 科研新人 | 学习论文结构、实验逻辑和科研表达方式 |
| 科技产品 / 投资 / 分析人员 | 快速理解生命科学研究进展 |

---

## 3. 用户痛点

| 用户痛点 | BioPaper AI 的解决方式 |
| --- | --- |
| 英文论文阅读速度慢 | 自动生成中文结构化阅读卡片 |
| 摘要过于笼统 | 拆分为背景、问题、方法、结果、结论、创新点 |
| AI 容易编造内容 | 每个重要输出尽量附带原文引用 |
| 论文实验设计难理解 | 拆解研究对象、实验方法、对照组和核心流程 |
| 图表信息密集 | MVP 先基于 figure legends 和 table captions 解释 |
| 不知道该追问什么 | 自动生成推荐追问问题 |
| 多篇论文关联困难 | 后续扩展研究主题聚类和关联分析 |

---

## 4. MVP 功能范围

MVP 只聚焦单篇论文，不做复杂权限、不做多人协作、不做多论文知识库。

### 4.1 MVP 必做功能

| 模块 | 功能说明 |
| --- | --- |
| PDF 上传 | 用户上传单篇英文生物学论文 PDF |
| 文件存储 | 将 PDF 保存到 Supabase Storage |
| 文本解析 | 从 PDF 中提取文本，尽量保留页码 |
| 文本切分 | 按页、段落和 chunk 切分论文内容 |
| 引用编号 | 为文本片段生成页码和段落编号 |
| 向量化 | 为论文 chunks 生成 embeddings |
| 向量检索 | 使用 pgvector 检索相关论文片段 |
| 中文阅读卡片 | 生成结构化中文论文摘要 |
| 关键实体提取 | 提取基因、蛋白、疾病、通路、方法、物种等实体 |
| 引用式问答 | 基于原文片段回答用户问题，并附引用 |
| 论文详情页 | 展示论文元信息、阅读卡片、实体和问答 |

### 4.2 MVP 输出内容

结构化阅读卡片建议包含：

| 模块 | 内容 |
| --- | --- |
| 一句话总结 | 用中文概括论文核心内容 |
| 研究背景 | 为什么这个科学问题重要 |
| 核心问题 | 作者想解决什么问题 |
| 研究对象 | 物种、细胞系、疾病、基因、蛋白等 |
| 方法概览 | 使用了哪些实验或分析方法 |
| 关键发现 | 3 到 6 条核心结果 |
| 主要结论 | 作者最终证明了什么 |
| 创新点 | 相比已有研究的新意 |
| 局限性 | 样本、方法、外推性等限制 |
| 值得追问 | 3 到 5 个后续问题 |
| 引用来源 | 页码、段落编号、原文片段 |

---

## 5. MVP 暂时不做的功能

| 暂不做 | 原因 |
| --- | --- |
| 复杂登录和权限系统 | 会增加认证、权限、用户隔离复杂度 |
| 多人协作 | MVP 先验证单人阅读体验 |
| 多篇论文知识库 | 先把单篇论文解析和问答打磨好 |
| 自动爬取论文 | 涉及版权、来源合规和反爬问题 |
| 高精度版面解析 | 普通文本解析先满足第一版 Demo |
| 图像级图表理解 | MVP 先解析图注和表注 |
| 文献引用网络 | 属于后续高级科研分析能力 |
| Word / Markdown 导出 | 可作为后续增强功能 |
| 复杂任务队列 | Vercel 部署下先使用简单 API 流程 |
| 移动端深度优化 | 第一版主要面向桌面端科研阅读 |

---

## 6. 页面结构

| 页面 | 路由 | 用途 |
| --- | --- | --- |
| 首页 | `/` | 展示产品定位、功能亮点、技术栈和 Demo |
| 上传页 | `/upload` | 上传 PDF，展示解析和分析状态 |
| 论文列表页 | `/papers` | 展示已上传论文列表 |
| 论文详情页 | `/papers/[id]` | 核心阅读工作台 |
| 设置页，后续 | `/settings` | 配置模型、API Key、语言偏好 |
| 登录页，后续 | `/login` | 后期接入 Supabase Auth |

### 6.1 论文详情页布局

建议使用适合桌面端的三栏布局：

| 区域 | 内容 |
| --- | --- |
| 左侧栏 | 论文元信息、章节导航、关键实体 |
| 中间主区域 | 中文结构化阅读卡片、关键结论、引用片段 |
| 右侧栏 | AI 问答面板、推荐追问、引用来源 |

---

## 7. 核心用户流程

1. 用户进入首页，了解 BioPaper AI 的能力。
2. 用户点击上传论文。
3. 用户上传一篇英文生物学 PDF。
4. 系统将 PDF 保存到 Supabase Storage。
5. 系统创建论文记录，状态为 `uploaded`。
6. 系统解析 PDF 文本，按页保存。
7. 系统将文本切分为 paragraphs 和 chunks。
8. 系统为 chunks 生成 embeddings，并存入 pgvector。
9. 系统调用大模型生成中文结构化阅读卡片。
10. 系统提取生命科学关键实体。
11. 用户进入论文详情页查看阅读卡片。
12. 用户在问答面板中提问。
13. 系统检索相关原文片段。
14. 系统基于检索结果生成中文回答。
15. 系统展示回答，并附带页码、段落编号和原文片段。

---

## 8. 技术架构

### 8.1 默认技术栈

| 层级 | 技术 |
| --- | --- |
| 前端框架 | Next.js App Router |
| 开发语言 | TypeScript |
| 样式 | Tailwind CSS |
| UI 组件 | shadcn/ui |
| 图标 | lucide-react |
| 后端接口 | Next.js Route Handlers 或 Server Actions |
| 数据库 | Supabase PostgreSQL |
| 文件存储 | Supabase Storage |
| 向量检索 | pgvector |
| PDF 解析 | pdf-parse、unpdf 或其他 PDF 文本解析库 |
| AI 调用 | Vercel AI SDK 或 OpenAI-compatible API |
| 部署 | Vercel |

### 8.2 架构示意

```txt
Browser
  -> Next.js App Router
  -> Upload API
  -> Supabase Storage
  -> PDF Text Parser
  -> Text Chunker
  -> PostgreSQL
  -> Embedding Model
  -> pgvector
  -> LLM Summary / QA
  -> Chinese Reading Card with Citations
```

---

## 9. 数据流

### 9.1 PDF 上传与分析流程

```txt
PDF Upload
  -> Save PDF to Supabase Storage
  -> Create paper record
  -> Extract text by page
  -> Save page text
  -> Split text into paragraphs
  -> Split paragraphs into chunks
  -> Generate citation metadata
  -> Generate embeddings
  -> Store vectors in pgvector
  -> Generate structured Chinese reading card
  -> Extract biological entities
  -> Save analysis result
```

### 9.2 引用式问答流程

```txt
User Question
  -> Generate question embedding
  -> Vector search relevant paper chunks
  -> Build prompt with original chunks
  -> LLM generates Chinese answer
  -> Attach citations
  -> Save QA history
  -> Render answer and evidence
```

### 9.3 引用格式建议

```txt
[p. 3, ¶12] The authors found that ...
```

每条重要 AI 输出尽量包含：

- 页码
- 段落编号
- 原文片段
- 对应中文解释

---

## 10. 数据库设计建议

### 10.1 核心数据表

| 表名 | 作用 |
| --- | --- |
| `papers` | 保存论文基础信息、文件地址、处理状态 |
| `paper_pages` | 保存每一页解析出来的文本 |
| `paper_chunks` | 保存可检索文本片段、页码、段落编号和 embedding |
| `paper_analyses` | 保存结构化中文阅读卡片 |
| `paper_entities` | 保存生命科学关键实体 |
| `qa_sessions` | 保存论文问答会话 |
| `qa_messages` | 保存用户问题、AI 回答和引用 |
| `figure_legends` | 保存图注和表注文本 |

### 10.2 关键字段建议

`papers`：

| 字段 | 用途 |
| --- | --- |
| `id` | 论文 ID |
| `title` | 论文标题 |
| `file_url` | PDF 文件地址 |
| `status` | uploaded / parsing / analyzed / failed |
| `created_at` | 上传时间 |

`paper_chunks`：

| 字段 | 用途 |
| --- | --- |
| `id` | chunk ID |
| `paper_id` | 所属论文 |
| `page_number` | 页码 |
| `paragraph_index` | 段落编号 |
| `section_name` | Introduction / Methods / Results 等 |
| `chunk_text` | 原文片段 |
| `embedding` | 向量 |
| `char_start` | 原文开始位置，后续可选 |
| `char_end` | 原文结束位置，后续可选 |

`paper_analyses`：

| 字段 | 用途 |
| --- | --- |
| `id` | 分析 ID |
| `paper_id` | 所属论文 |
| `summary_json` | 结构化阅读卡片 JSON |
| `model` | 使用的模型 |
| `created_at` | 分析时间 |

---

## 11. 推荐项目目录结构

```txt
biopaper-ai/
  app/
    page.tsx
    layout.tsx
    globals.css
    upload/
      page.tsx
    papers/
      page.tsx
      [id]/
        page.tsx
    api/
      papers/
        route.ts
      upload/
        route.ts
      analyze/
        route.ts
      chat/
        route.ts

  components/
    app-sidebar.tsx
    paper-card.tsx
    upload-dropzone.tsx
    reading-card.tsx
    citation-badge.tsx
    qa-panel.tsx
    entity-list.tsx
    figure-legend-list.tsx
    empty-state.tsx

  components/ui/
    shadcn generated components

  lib/
    supabase/
      client.ts
      server.ts
    pdf/
      parse-pdf.ts
      chunk-text.ts
      detect-sections.ts
    ai/
      client.ts
      prompts.ts
      summarize-paper.ts
      extract-entities.ts
      answer-with-citations.ts
      embeddings.ts
    db/
      papers.ts
      chunks.ts
      analyses.ts
      questions.ts
    utils.ts

  types/
    paper.ts
    analysis.ts
    citation.ts
    entity.ts

  supabase/
    migrations/
      001_init.sql
      002_pgvector.sql
    seed.sql

  public/
    demo/
      sample-paper.pdf
    images/
      og-image.png

  docs/
    product-plan.md
    architecture.md
    prompt-design.md
    roadmap.md

  .env.example
  README.md
  package.json
  tailwind.config.ts
  next.config.ts
  tsconfig.json
```

---

## 12. 目录和文件用途说明

| 路径 | 用途 |
| --- | --- |
| `app/page.tsx` | 产品首页，适合 GitHub 展示和 Demo 入口 |
| `app/layout.tsx` | 全局布局、字体、元信息 |
| `app/globals.css` | Tailwind 全局样式和主题变量 |
| `app/upload/page.tsx` | PDF 上传页面 |
| `app/papers/page.tsx` | 论文列表页面 |
| `app/papers/[id]/page.tsx` | 单篇论文阅读工作台 |
| `app/api/upload/route.ts` | 处理 PDF 上传 |
| `app/api/papers/route.ts` | 获取论文列表或创建论文记录 |
| `app/api/analyze/route.ts` | 触发论文解析、摘要和实体提取 |
| `app/api/chat/route.ts` | 引用式问答接口 |
| `components/upload-dropzone.tsx` | 上传拖拽区域 |
| `components/reading-card.tsx` | 中文结构化阅读卡片展示 |
| `components/citation-badge.tsx` | 页码和段落引用标签 |
| `components/qa-panel.tsx` | 问答输入、回答和引用展示 |
| `components/entity-list.tsx` | 关键实体列表 |
| `lib/supabase/client.ts` | 浏览器端 Supabase 客户端 |
| `lib/supabase/server.ts` | 服务端 Supabase 客户端 |
| `lib/pdf/parse-pdf.ts` | PDF 文本解析 |
| `lib/pdf/chunk-text.ts` | 段落和 chunk 切分 |
| `lib/pdf/detect-sections.ts` | 粗略识别论文 section |
| `lib/ai/client.ts` | AI 模型客户端封装 |
| `lib/ai/prompts.ts` | Prompt 模板集中管理 |
| `lib/ai/summarize-paper.ts` | 生成中文结构化阅读卡片 |
| `lib/ai/extract-entities.ts` | 提取生命科学实体 |
| `lib/ai/answer-with-citations.ts` | 基于检索片段生成引用式回答 |
| `lib/ai/embeddings.ts` | 生成文本向量 |
| `lib/db/*` | 数据库读写封装 |
| `types/*` | TypeScript 类型定义 |
| `supabase/migrations/*` | 数据库迁移 SQL |
| `docs/*` | 产品、架构、Prompt、路线图文档 |

---

## 13. 功能模块开发顺序

建议按以下顺序开发，避免一开始被复杂 AI 流程卡住。

| 顺序 | 模块 | 目标 |
| --- | --- | --- |
| 1 | 项目初始化 | 创建 Next.js、TypeScript、Tailwind、shadcn/ui 基础项目 |
| 2 | 静态页面 | 完成首页、上传页、论文详情页静态 UI |
| 3 | Supabase 基础 | 创建数据库表、Storage bucket、环境变量 |
| 4 | PDF 上传 | 实现 PDF 上传并创建 paper 记录 |
| 5 | PDF 解析 | 从 PDF 中提取文本并保存页码 |
| 6 | 文本切分 | 生成 paragraphs 和 chunks，并保留引用信息 |
| 7 | AI 摘要 | 调用模型生成中文结构化阅读卡片 |
| 8 | 详情页展示 | 将阅读卡片、实体、引用片段展示出来 |
| 9 | Embedding | 为 chunks 生成向量并写入 pgvector |
| 10 | RAG 问答 | 实现基于检索片段的引用式问答 |
| 11 | 图注解释 | 解析 figure legends 和 table captions |
| 12 | 打磨展示 | 优化加载、错误、空状态和 README |
| 13 | 部署上线 | 部署到 Vercel，连接 Supabase |

---

## 14. Prompt 设计原则

BioPaper AI 的 Prompt 需要坚持 citation-first 原则。

### 14.1 摘要 Prompt 原则

- 输出中文。
- 使用结构化 JSON 或稳定 Markdown。
- 不允许脱离原文推断。
- 每个关键发现尽量附引用来源。
- 如果原文证据不足，必须说明“原文未明确说明”。
- 保留专业术语的英文名，例如 gene、protein、pathway。

### 14.2 问答 Prompt 原则

- 只基于提供的论文片段回答。
- 不知道就说不知道。
- 回答必须包含引用。
- 中文解释要清楚，但不能编造论文外信息。
- 引用格式统一为 `[p. 页码, ¶段落]`。

---

## 15. GitHub 展示页面设计建议

首页需要看起来像一个真实产品，而不是普通练习项目。

### 15.1 首页内容结构

| 区域 | 内容 |
| --- | --- |
| Hero | 一句话介绍：AI-powered literature reading assistant for life science |
| 产品截图 | 展示论文阅读卡片和引用式问答 Mockup |
| 核心功能 | 中文结构化摘要、引用式问答、生命科学实体提取 |
| 工作流 | Upload -> Parse -> Analyze -> Ask |
| 技术栈 | Next.js、Supabase、PostgreSQL、pgvector、AI SDK |
| 可信设计 | Citation-first、evidence-grounded、RAG |
| CTA | Upload a paper、View GitHub |

### 15.2 视觉风格建议

- 主色使用科研感的深蓝、青绿色、米白色。
- 避免默认紫色渐变和模板感 UI。
- 使用卡片式阅读区，模拟真实科研工作台。
- 引用标签使用醒目的小徽章，例如 `p. 4 · ¶18`。
- 页面需要适合桌面端展示，同时保持基本响应式。

---

## 16. 产品经理简历展示亮点

这个项目适合从产品、工程和 AI 应用三个角度展示。

| 能力方向 | 展示亮点 |
| --- | --- |
| 产品定位 | 面向生命科学研究者，解决英文论文阅读和 AI 可信度问题 |
| 用户洞察 | 针对科研阅读慢、摘要不可追溯、图表难理解等痛点设计功能 |
| AI 架构 | 使用 RAG、向量检索和 citation-first 机制降低幻觉 |
| 工程实现 | 使用 Next.js、Supabase、PostgreSQL、pgvector 完成端到端 MVP |
| 数据建模 | 设计页码、段落、chunk、embedding、analysis、citation 数据结构 |
| Prompt 设计 | 设计结构化摘要、实体提取、引用式问答 Prompt |
| 可部署性 | 支持 Vercel 部署，具备完整 README 和演示流程 |
| 可扩展性 | 预留图表理解、多篇论文关联、研究主题分析能力 |

简历项目描述示例：

```txt
BioPaper AI：面向生命科学研究者的 AI 文献阅读助手。项目支持英文论文 PDF 上传、全文解析、中文结构化阅读卡片生成、生命科学实体提取，以及基于 pgvector 的原文引用式问答。通过 citation-first 的 RAG 架构降低大模型幻觉风险，并使用 Next.js、Supabase、PostgreSQL、pgvector 和 AI SDK 完成可部署 MVP。
```

---

## 17. README 结构建议

README 需要同时体现产品思维和工程能力。

推荐结构：

```txt
# BioPaper AI

## Product Overview
## Demo Screenshots
## Key Features
## User Flow
## Tech Stack
## Architecture
## Data Flow
## Database Schema
## AI Prompt Strategy
## Citation Design
## Local Development
## Environment Variables
## Supabase Setup
## Vercel Deployment
## Roadmap
## Limitations
## License
```

README 中必须突出：

- Citation-first：所有 AI 输出尽量附引用来源。
- RAG Architecture：体现 AI 应用工程能力。
- Life Science Focus：体现垂直领域产品思维。
- Deployable MVP：体现工程落地能力。

---

## 18. 开发里程碑

| 里程碑 | 目标 | 交付物 |
| --- | --- | --- |
| M0 | 项目规划 | 本文档、README 初稿、架构说明 |
| M1 | 前端骨架 | 首页、上传页、论文详情页静态 UI |
| M2 | 数据库基础 | Supabase 表结构、Storage、环境变量 |
| M3 | PDF 解析 | 上传 PDF 并提取页码文本 |
| M4 | AI 摘要 | 生成中文结构化阅读卡片 |
| M5 | RAG 问答 | 支持基于原文片段的引用式回答 |
| M6 | 展示优化 | Demo 数据、截图、加载和错误状态 |
| M7 | 部署上线 | Vercel 部署、README 完整化 |
| M8 | 增强功能 | 实体抽取、图注解释、研究关联分析 |

---

## 19. 第一阶段执行清单

下一步正式进入工程实现时，建议先做以下任务：

1. 初始化 Next.js 项目。
2. 安装 Tailwind CSS、shadcn/ui、lucide-react。
3. 搭建首页、上传页、论文列表页、论文详情页静态结构。
4. 创建 `.env.example`。
5. 创建 README 初稿。
6. 创建 Supabase 数据库迁移文件。
7. 实现 PDF 上传接口。
8. 实现 PDF 文本解析接口。

第一阶段完成标准：

- 本地项目能启动。
- 首页能展示产品定位。
- 上传页有基础 UI。
- 论文详情页有静态阅读卡片样式。
- README 能说明项目是什么、怎么运行、后续怎么做。

---

## 20. MVP 成功标准

MVP 完成时应满足：

- 可以上传一篇英文生物学 PDF。
- 可以从 PDF 中提取文本。
- 可以生成中文结构化阅读卡片。
- 可以基于论文内容进行问答。
- AI 回答至少包含页码或段落级引用。
- 项目可以部署到 Vercel。
- README 足够完整，能展示产品思维和工程能力。

---

## 21. 项目边界提醒

BioPaper AI 第一版最重要的不是功能数量，而是可信阅读体验。

优先级排序：

1. 论文内容能被正确解析。
2. AI 输出能结构化呈现。
3. 关键结论能追溯到原文。
4. 用户能围绕论文继续提问。
5. 页面看起来像一个认真设计过的科研产品。

暂时不要为了“看起来高级”而过早加入复杂权限、多用户协作、多论文知识库或图像理解。先把单篇论文的阅读闭环做好，这个项目就已经具备很强的展示价值。
