# BioPaper AI

面向生命科学研究者的 AI 文献阅读助手。

BioPaper AI 可以上传英文生物学论文 PDF，解析论文文本，生成中文结构化阅读卡片，并支持基于原文 Citation 的 RAG 问答、关键生物实体提取、图表说明解释、研究方向关联分析和 Markdown 阅读卡片导出。

这个项目不是一个简单的“PDF + ChatGPT”套壳，而是围绕科研阅读场景设计的一套完整 AI 产品原型：从 PDF 解析、数据建模、向量检索、证据引用、防幻觉质量控制，到适合 GitHub 展示和 Demo 录制的前端体验。

## Screenshots

> 截图建议放在 `docs/images/` 目录，并在下方替换图片路径。

| 首页 | PDF 上传 |
| --- | --- |
| ![Home](docs/images/home.png) | ![Upload](docs/images/upload.png) |

| 文献分析结果页 | 原文引用问答 |
| --- | --- |
| ![Paper Analysis](docs/images/paper-analysis.png) | ![Citation QA](docs/images/citation-qa.png) |

| Markdown 导出 |
| --- |
| ![Markdown Export](docs/images/markdown-export.png) |

## Before / After

**Before**

阅读一篇英文生物学论文通常需要 1 到 2 小时。研究者需要在摘要、方法、结果、图表和补充材料之间来回跳转，还要手动记录关键基因、蛋白、代谢物、实验方法和结论证据。

**After**

BioPaper AI 可在数分钟内生成中文结构化阅读卡片，并支持带原文引用的问答。用户可以快速理解论文价值，同时通过 Citation 回到原文核查证据，减少“看似合理但无法追溯”的 AI 幻觉风险。

## Core Features

- **PDF 上传与文本解析**：上传英文论文 PDF，解析标题、作者、摘要、DOI、页数和章节结构。
- **中文结构化摘要**：生成研究背景、研究目的、实验材料、实验方法、主要结果、结论、创新点和局限性。
- **关键基因 / 蛋白 / 代谢物提取**：提取 gene、protein、metabolite、species、method、treatment、phenotype 等生物实体。
- **Figure caption 与 Results 解释**：MVP 阶段基于 Figure/Table caption、nearby text 和 Results 文本解释图表。
- **RAG 原文引用问答**：基于论文 chunks 检索相关原文，回答时展示 Citation、页码、章节和 evidenceText。
- **与用户研究方向的关联分析**：用户输入自己的研究主题，系统输出可借鉴方法、相关实体、可能假设和后续实验建议。
- **Markdown 阅读卡片导出**：导出适合 Obsidian、Notion、Typora 使用的 Markdown 阅读笔记。
- **AI 输出质量控制**：内置 Citation Coverage、Evidence Consistency 和 Confidence Label，提示用户哪些内容需要回到原文确认。

## Product Design

### Target Users

- 生命科学、生物医学、药学、生信方向的研究生和科研人员
- 需要快速筛选论文价值的科研工作者
- 正在做文献综述、开题、实验设计或课题调研的用户
- 希望展示 AI 产品设计和工程能力的产品经理 / AI 应用开发者

### User Pain Points

- 英文生物学论文信息密度高，实验链路长，阅读成本高
- 方法、结果和图表之间关联复杂，初读时很难快速建立结构
- 传统 AI 总结容易“说得像真的”，但缺少原文引用和可核查证据
- 阅读后的知识难以沉淀到 Obsidian、Notion 或个人文献库
- 很难判断一篇论文与自己的研究方向到底有什么关系

### MVP Scope

MVP 聚焦“单篇论文深度阅读”：

- 支持单篇 PDF 上传
- 支持文本解析和章节识别
- 支持中文结构化摘要
- 支持关键实体提取
- 支持 Figure/Table caption 解释
- 支持基于原文引用的 RAG 问答
- 支持研究方向关联分析
- 支持 Markdown 导出
- 支持本地 mock store 和 Supabase 持久化的渐进式切换

暂不包含：

- 多人协作
- 复杂权限系统
- 文献集合知识库
- Zotero 深度同步
- 真正多模态图像识别

### User Flow

1. 用户上传英文生物学论文 PDF
2. 系统解析 PDF 文本并识别章节
3. 用户进入论文分析工作台
4. 用户生成结构化摘要、提取关键实体、解释图表
5. 用户建立 RAG 索引并基于原文提问
6. 用户输入自己的研究方向，分析论文与课题的关联
7. 用户导出 Markdown 阅读卡片，沉淀到个人知识库

### Information Architecture

- 首页：产品定位、流程、Before/After、功能亮点、技术栈和项目指标
- 上传页：PDF 上传、状态反馈、流程进度和隐私提示
- 分析页：论文信息、分析进度、结构导航、摘要、实体、图表、问答、研究启发和导出
- About 页：项目背景、产品设计说明、技术架构图和 Roadmap

### Core Metrics

- PDF 解析成功率
- 结构化摘要生成成功率
- Citation Coverage：关键结论中带引用的比例
- Evidence Consistency：引用 evidenceText 可回溯到原文的比例
- RAG 问答命中率
- Markdown 导出使用率
- 用户从上传到获得第一张阅读卡片的时间

## Technical Architecture

| Layer | Tech |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript |
| Styling | Tailwind CSS, shadcn/ui-style components, lucide-react |
| API | Next.js API Routes |
| Database | Supabase, PostgreSQL |
| Vector Search | pgvector |
| PDF Parsing | Server-side PDF text parsing |
| AI Provider | AI SDK / OpenAI-compatible API |
| RAG | chunking, embedding, vector retrieval, citation-grounded answering |
| Export | Browser-side Markdown generation |

## RAG Pipeline

```mermaid
flowchart LR
  A[PDF Upload] --> B[Text Parsing]
  B --> C[Chunking]
  C --> D[Embedding]
  D --> E[Vector Search]
  E --> F[LLM Answer]
  F --> G[Citation Display]
```

### RAG Design Notes

- chunk 按章节优先切分，保留 `sectionTitle`、`pageNumber` 和 `chunkIndex`
- embedding 写入 `paper_chunks`
- 用户提问时先生成 query embedding
- 使用向量检索获取 topK chunks
- LLM 只能基于 retrieved context 回答
- 回答必须附带 Citation
- 如果原文没有足够依据，必须明确回答“论文原文中未找到足够依据”

## Data Model

### `papers`

保存论文基本信息，包括标题、作者、期刊、年份、DOI、摘要、上传时间、文件名、文件地址和页数。

### `paper_sections`

保存论文结构化章节，例如 Abstract、Introduction、Methods、Results、Discussion、Conclusion、References。

### `paper_chunks`

保存用于 RAG 检索的文本块，包括 chunk 内容、页码、token count、section title 和 embedding。

### `paper_summaries`

保存中文结构化摘要，包括背景、目的、材料、方法、结果、结论、创新点、局限性、关键词和 citationHints。

### `bio_entities`

保存关键生物实体，例如基因、蛋白、代谢物、物种、组织、处理条件、通路、实验方法和表型。

### `figure_insights`

保存 Figure/Table caption 解释，包括图表 label、caption、中文解释、相关结果、页码和 confidence。

### `chat_messages`

保存原文问答消息，包括用户问题、AI 回答和引用来源。

## Local Development

### 1. Clone

```bash
git clone https://github.com/your-username/biopaper-ai.git
cd biopaper-ai
```

### 2. Install

```bash
npm install
```

### 3. Environment Variables

复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

填写 AI Provider 和 Supabase 配置。

### 4. Supabase Setup

1. 在 Supabase 创建新项目
2. 打开 SQL Editor
3. 执行：

```text
supabase/migrations/001_biopaper_core_schema.sql
```

4. 在 Project Settings 中复制：

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

如果暂时不配置 Supabase，项目会自动 fallback 到本地 `.data` mock store。

### 5. Dev

```bash
npm run dev
```

打开：

```text
http://localhost:3000
```

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

AI_API_KEY=
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_EMBEDDING_MODEL=text-embedding-3-small
```

说明：

- `NEXT_PUBLIC_SUPABASE_URL`：Supabase 项目 URL，可暴露给前端
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`：Supabase anon key，可暴露给前端
- `SUPABASE_SERVICE_ROLE_KEY`：服务端数据库写入使用，不能暴露给前端
- `AI_API_KEY`：OpenAI-compatible API Key
- `AI_BASE_URL`：OpenAI-compatible API endpoint
- `AI_MODEL`：用于摘要、实体、图表解释和问答的 LLM
- `AI_EMBEDDING_MODEL`：用于 RAG 检索的 embedding 模型

## AI Quality Control

BioPaper AI 内置了一层 AI 输出质量控制机制，用来降低科研场景中最常见的幻觉风险。

### Citation Coverage

统计 AI 输出中有多少关键结论带有引用。如果引用覆盖率低于阈值，前端会提示用户谨慎阅读。

### Evidence Consistency

检查 citation 的 `evidenceText` 是否真的出现在论文原文或 chunk 中。如果无法匹配，会标记为 suspicious。

### Confidence Label

将摘要、实体、图表解释和问答输出转换为可读质量提示：

- 绿色：引用充分
- 黄色：部分内容缺少引用
- 红色：证据不足，建议回到原文确认

## Project Highlights

- **垂直场景明确**：专注生命科学论文阅读，不做泛化聊天机器人。
- **不只是聊天机器人**：覆盖 PDF 解析、结构化摘要、实体抽取、图表解释、RAG 问答、研究启发和 Markdown 导出。
- **有引用和防幻觉设计**：所有关键输出尽量绑定 evidenceText，并通过 Citation Coverage 和 Evidence Consistency 做质量检查。
- **有产品指标意识**：围绕阅读效率、引用覆盖率、证据一致性、问答命中率和导出使用率设计评估指标。
- **适合科研阅读场景**：保留 gene、protein、metabolite、species、method 等英文术语，输出适合研究者阅读和复用。
- **适合展示工程能力**：包含前端页面、API routes、Supabase schema、pgvector RAG、AI prompt design 和本地 fallback store。

## Roadmap

短期计划：

- 支持多篇论文对比
- 支持文献集合知识库
- 支持真正多模态图像理解
- 支持 Zotero 导入
- 支持导出 Word / PDF

中长期计划：

- 支持研究主题下的论文聚类和综述生成
- 支持实验方法复用推荐
- 支持多论文之间的基因、代谢物、通路交叉分析
- 支持用户私有知识库和长期记忆
- 支持更细粒度的权限和团队协作

## Product Manager Retrospective

### 为什么选择这个场景？

生命科学论文阅读是一个高频、高认知负荷、强证据依赖的场景。研究者不只需要“总结”，还需要知道结论来自哪里、实验是否支持、方法是否可复用，以及这篇论文是否和自己的研究方向有关。因此，这个场景天然适合做一个带 Citation 和质量控制的 AI 产品。

### 如何定义 MVP？

MVP 没有从“大而全的文献管理系统”开始，而是聚焦单篇论文深度阅读。单篇论文已经能覆盖 PDF 解析、章节识别、摘要生成、实体提取、RAG 问答、研究启发和导出，这条链路足以验证核心价值：AI 是否能显著降低理解一篇论文的成本。

### 如何平衡准确性和可用性？

产品没有要求 AI 一次性替代研究者判断，而是把 AI 定位为“阅读辅助”和“证据整理工具”。界面上优先展示结构化结果，同时保留 Citation、页码、章节和 evidenceText，让用户可以快速回到原文确认。这样既提高效率，又避免把 AI 输出包装成绝对正确的结论。

### 如何设计防幻觉机制？

防幻觉不是只靠一句 Prompt，而是通过多层机制实现：

- Prompt 中要求不编造、不确定就说明
- 输出 JSON schema，减少格式漂移
- RAG 问答只能基于 retrieved context
- 关键结论必须尽量附带 Citation
- Citation Coverage 检查引用覆盖率
- Evidence Consistency 检查 evidenceText 是否能回溯到原文
- Confidence Label 提醒用户哪些内容需要谨慎使用

### 如何衡量项目效果？

可以从产品效果和 AI 质量两个维度衡量：

- 用户从上传 PDF 到获得第一张阅读卡片的时间
- 结构化摘要是否覆盖论文核心模块
- RAG 问答是否能命中正确原文片段
- Citation Coverage 是否达到预期阈值
- Evidence Consistency 中 suspicious citation 的比例
- 用户是否愿意导出 Markdown 并沉淀到自己的知识库

## License

MIT License

Copyright (c) 2026 BioPaper AI

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the conditions of the MIT License.
