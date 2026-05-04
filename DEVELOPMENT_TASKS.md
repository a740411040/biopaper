# BioPaper AI 开发任务清单

本文档用于将 BioPaper AI 拆解为可执行的 GitHub Issues / Notion 项目管理任务。建议以 Epic 作为 GitHub Milestone 或 Notion 分组，以 Task 作为 Issue，以 Subtask 作为 Checklist。

优先级说明：

- `P0`：MVP 必须完成，影响主流程闭环
- `P1`：重要增强，提升产品完整度
- `P2`：展示优化或后续扩展

难度说明：

- `Easy`：半天内可完成
- `Medium`：1-2 天可完成
- `Hard`：需要较多调试、架构设计或外部服务接入

## Epic 1：项目初始化

### Task 1.1 初始化 Next.js 项目

- 目标：搭建 BioPaper AI 的前端与服务端基础工程。
- 输入：项目名称、技术栈约束、目录结构规划。
- 输出：可运行的 Next.js App Router 项目。
- 验收标准：`npm run dev` 可启动；首页可访问；TypeScript 无报错。
- 优先级：P0
- 难度：Easy
- 依赖任务：无
- Subtasks：
  - 创建 Next.js App Router 项目
  - 配置 TypeScript
  - 配置 Tailwind CSS
  - 配置路径别名
  - 创建基础 `app/layout.tsx`
  - 创建基础首页

### Task 1.2 配置基础 UI 组件体系

- 目标：建立统一的 UI 基础组件，避免后续页面样式混乱。
- 输入：Tailwind CSS、shadcn/ui 风格规范、lucide-react 图标。
- 输出：Button、Card、Badge、EmptyState、LoadingState 等基础组件。
- 验收标准：组件可复用；页面样式统一；移动端基本可用。
- 优先级：P0
- 难度：Easy
- 依赖任务：Task 1.1
- Subtasks：
  - 创建 `components/ui/button.tsx`
  - 创建 `components/ui/card.tsx`
  - 创建 `components/ui/badge.tsx`
  - 创建 EmptyState
  - 创建 LoadingState
  - 创建 Navbar

### Task 1.3 配置代码质量检查

- 目标：保证项目在迭代过程中类型正确、风格稳定。
- 输入：ESLint、TypeScript。
- 输出：可运行的 lint 和 typecheck 脚本。
- 验收标准：`npm run lint` 和 `npm run typecheck` 通过。
- 优先级：P0
- 难度：Easy
- 依赖任务：Task 1.1
- Subtasks：
  - 配置 ESLint
  - 配置 TypeScript strict 检查
  - 添加 npm scripts
  - 在每个 Epic 完成后执行检查

## Epic 2：UI 与页面

### Task 2.1 设计首页

- 目标：让访客快速理解 BioPaper AI 是什么、解决什么问题。
- 输入：产品定位、核心功能、目标用户、项目亮点。
- 输出：首页 `/`。
- 验收标准：首页包含 Hero、产品流程、Before/After、功能亮点、技术栈和指标卡片。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 1.2
- Subtasks：
  - 创建 HeroSection
  - 创建 ProductFlow
  - 创建 BeforeAfterCard
  - 创建 FeatureCard
  - 创建 TechStackGrid
  - 创建 MetricCard
  - 创建 DemoSection

### Task 2.2 设计上传页面

- 目标：提供清晰、可信、适合演示的 PDF 上传入口。
- 输入：上传流程、文件限制、隐私提示。
- 输出：上传页 `/upload`。
- 验收标准：支持点击和拖拽上传；显示状态；显示支持内容和隐私提示。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 1.2
- Subtasks：
  - 创建 UploadDropzone
  - 添加文件类型校验
  - 添加文件大小校验
  - 添加上传状态
  - 添加流程进度条
  - 添加隐私提示卡片

### Task 2.3 设计论文分析结果页

- 目标：构建论文分析工作台，展示 AI 分析全流程。
- 输入：PaperAnalysisBundle、mock 数据。
- 输出：论文页 `/paper/[id]`。
- 验收标准：页面包含 PaperHeader、AnalysisProgress、PaperTabs、QuickActions。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 PaperHeader
  - 创建 AnalysisProgress
  - 创建 PaperTabs
  - 创建 PaperQuickActions
  - 设计左侧结构导航
  - 设计右侧快捷操作区

### Task 2.4 设计 About 页面

- 目标：展示项目背景、产品思维、技术架构和 Roadmap。
- 输入：项目规划、技术架构说明。
- 输出：About 页面 `/about`。
- 验收标准：包含产品设计说明、ArchitectureDiagram、RoadmapTimeline。
- 优先级：P1
- 难度：Easy
- 依赖任务：Task 1.2
- Subtasks：
  - 创建 ArchitectureDiagram
  - 创建 RoadmapTimeline
  - 编写产品设计说明
  - 编写技术实现说明

## Epic 3：PDF 上传与解析

### Task 3.1 实现前端 PDF 上传

- 目标：让用户可以上传英文论文 PDF。
- 输入：PDF 文件。
- 输出：multipart/form-data 请求。
- 验收标准：仅允许 PDF；最大 30MB；上传过程有清晰状态。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 2.2
- Subtasks：
  - 支持点击选择文件
  - 支持拖拽上传
  - 校验 `.pdf`
  - 校验文件大小
  - 显示文件名和大小
  - 显示上传、解析、完成状态

### Task 3.2 创建上传 API

- 目标：服务端接收 PDF 并保存文件。
- 输入：multipart/form-data。
- 输出：paperId、paper metadata、parseResult。
- 验收标准：POST `/api/papers/upload` 可接收 PDF 并返回 paperId。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 3.1
- Subtasks：
  - 创建 API route
  - 校验文件类型
  - 校验文件大小
  - 保存到本地临时目录
  - 返回友好错误信息

### Task 3.3 实现 PDF 文本解析

- 目标：从 PDF 中提取全文、页文本、标题、摘要和章节。
- 输入：PDF Buffer。
- 输出：ParsedPdfResult。
- 验收标准：能解析常见英文论文；解析失败时有错误提示。
- 优先级：P0
- 难度：Hard
- 依赖任务：Task 3.2
- Subtasks：
  - 选择服务端 PDF 解析库
  - 实现 `parsePdf.ts`
  - 提取 fullText
  - 提取 pageTexts
  - 估算 pageCount
  - 处理解析异常

### Task 3.4 实现论文元数据提取

- 目标：从 PDF 文本中初步识别 title、authors、abstract、DOI、year。
- 输入：ParsedPdfResult。
- 输出：Paper 基础字段。
- 验收标准：至少能识别 title、abstract 和 DOI；无法识别时有 fallback。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 3.3
- Subtasks：
  - 实现 `extractMetadata.ts`
  - 识别 DOI
  - 识别年份
  - 识别 Abstract
  - 识别标题候选
  - 设置 fallback 文案

### Task 3.5 实现章节识别

- 目标：识别 Abstract、Introduction、Methods、Results、Discussion、Conclusion、References。
- 输入：fullText、pageTexts。
- 输出：PaperSection[]。
- 验收标准：支持常见大小写和同义标题。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 3.3
- Subtasks：
  - 实现 `sectionDetector.ts`
  - 支持 Methods / Materials and Methods
  - 支持 Discussion / Conclusion
  - 推断 pageStart 和 pageEnd
  - 无法识别时返回 fullText section

## Epic 4：数据模型与存储

### Task 4.1 定义 TypeScript 数据模型

- 目标：为后续 AI、数据库和前端页面建立统一类型。
- 输入：产品数据对象。
- 输出：`src/types/*.ts`。
- 验收标准：Paper、PaperSection、PaperChunk、PaperSummary、BioEntity、FigureInsight、ChatMessage 类型完整。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 1.1
- Subtasks：
  - 创建 `src/types/paper.ts`
  - 创建 `src/types/entity.ts`
  - 创建 `src/types/chat.ts`
  - 创建 `src/types/api.ts`
  - 定义枚举类型
  - 定义 API response 类型

### Task 4.2 创建 mock 数据

- 目标：在真实 API 完成前支撑完整页面展示。
- 输入：PaperAnalysisBundle 类型。
- 输出：`src/lib/mock-data.ts`。
- 验收标准：分析页可展示摘要、实体、图表、问答和研究启发。
- 优先级：P0
- 难度：Easy
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 mockPaper
  - 创建 mockSections
  - 创建 mockSummary
  - 创建 mockBioEntities
  - 创建 mockFigureInsights
  - 创建 mockChatMessages
  - 创建 mockResearchRelevance

### Task 4.3 实现本地 mock store

- 目标：在无 Supabase 时保存上传和分析结果。
- 输入：PaperRecord。
- 输出：`.data/papers/*.json`。
- 验收标准：上传后的 paperId 可再次读取；API 可读写本地记录。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 3.2、Task 4.1
- Subtasks：
  - 创建 `paperStore.ts`
  - 保存上传文件
  - 保存 paper record
  - 读取 paper record
  - 保存 summary
  - 保存 entities
  - 保存 chunks
  - 保存 figure insights
  - 保存 chat messages

### Task 4.4 设计 SQL schema

- 目标：为 Supabase 持久化准备数据库结构。
- 输入：TypeScript 数据模型。
- 输出：Supabase migration SQL。
- 验收标准：SQL 可执行；包含主键、外键、索引和 pgvector。
- 优先级：P1
- 难度：Hard
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 papers 表
  - 创建 paper_sections 表
  - 创建 paper_chunks 表
  - 创建 paper_summaries 表
  - 创建 bio_entities 表
  - 创建 figure_insights 表
  - 创建 chat_messages 表
  - 创建 pgvector extension
  - 创建 match_paper_chunks function

## Epic 5：结构化摘要

### Task 5.1 设计摘要 Prompt

- 目标：让模型输出适合科研阅读的中文结构化摘要。
- 输入：paper、abstract、sections。
- 输出：PaperSummary JSON。
- 验收标准：Prompt 要求不编造、不确定说明、保留术语、附 evidenceText。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 `summarizePaper.ts`
  - 定义 JSON schema
  - 加入防幻觉要求
  - 加入 citationHints 要求
  - 设计长文本截断策略

### Task 5.2 封装 AI JSON 调用

- 目标：统一处理 OpenAI-compatible API 调用和 JSON 解析。
- 输入：messages、schema validator。
- 输出：类型安全 JSON。
- 验收标准：API Key 从服务端环境变量读取；模型输出非 JSON 时给出错误。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 5.1
- Subtasks：
  - 创建 `client.ts`
  - 创建 `generateJson.ts`
  - 支持 AI_BASE_URL
  - 支持 AI_MODEL
  - 实现 JSON parse fallback
  - 实现 validate 回调

### Task 5.3 创建摘要 API

- 目标：生成并保存结构化摘要。
- 输入：paperId、sections、abstract。
- 输出：PaperSummary。
- 验收标准：POST `/api/papers/[id]/summarize` 返回 summary 并保存。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 5.2、Task 4.3
- Subtasks：
  - 创建 API route
  - 读取 paper record
  - 构造 prompt
  - 调用 generateJson
  - 校验 summary 格式
  - 保存 summary

### Task 5.4 接入摘要前端

- 目标：在分析页展示和重新生成摘要。
- 输入：PaperSummary。
- 输出：Summary Tab。
- 验收标准：支持生成、loading、错误提示、重新生成、citationHints 展示。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 5.3、Task 2.3
- Subtasks：
  - 创建 SummaryCard
  - 添加生成按钮
  - 显示 loading 状态
  - 显示摘要分区
  - 显示 citationHints
  - 显示错误信息

## Epic 6：关键实体提取

### Task 6.1 设计实体提取 Prompt

- 目标：从论文中提取关键生物实体。
- 输入：paper、sections、abstract。
- 输出：BioEntity[]。
- 验收标准：支持 gene、protein、metabolite、species、method 等类型；每个实体有 evidenceText 和 confidence。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 4.1、Task 5.2
- Subtasks：
  - 创建 `extractBioEntities.ts`
  - 定义允许实体类型
  - 要求不编造
  - 要求 evidenceText
  - 要求 confidence
  - 限制最大实体数量

### Task 6.2 创建实体提取 API

- 目标：调用模型提取实体并保存。
- 输入：paperId、sections。
- 输出：BioEntity[]。
- 验收标准：POST `/api/papers/[id]/extract-entities` 可返回实体数组。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 6.1、Task 4.3
- Subtasks：
  - 创建 API route
  - 读取 paper record
  - 调用 AI
  - 校验 entity schema
  - clamp confidence
  - 保存 entities

### Task 6.3 实体前端展示

- 目标：让用户快速浏览和筛选关键实体。
- 输入：BioEntity[]。
- 输出：EntityPanel。
- 验收标准：支持统计、筛选、搜索、复制、置信度展示。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 6.2
- Subtasks：
  - 创建 EntityPanel
  - 创建 EntityCard
  - 创建 EntityFilter
  - 显示实体统计
  - 支持类型筛选
  - 支持名称搜索
  - 支持复制实体列表

## Epic 7：RAG 引用问答

### Task 7.1 实现 chunk 切分

- 目标：将论文按章节切分为适合检索的 chunks。
- 输入：PaperSection[]。
- 输出：PaperChunk[]。
- 验收标准：保留 sectionTitle、pageNumber、chunkIndex；避免粗暴截断句子。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 `chunkText.ts`
  - 按 section 优先切分
  - 控制 chunk 长度
  - 添加 overlap
  - 估算 tokenCount

### Task 7.2 封装 embedding 调用

- 目标：为 chunks 和用户问题生成 embedding。
- 输入：text[]。
- 输出：number[][]。
- 验收标准：支持批量生成；环境变量读取 embedding 模型。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 5.2
- Subtasks：
  - 创建 `embedding.ts`
  - 支持 AI_EMBEDDING_MODEL
  - 支持批量请求
  - 处理 API 错误
  - 返回向量数组

### Task 7.3 创建文献索引 API

- 目标：生成 chunks 和 embeddings 并保存。
- 输入：paperId。
- 输出：PaperChunk[]。
- 验收标准：POST `/api/papers/[id]/index` 可建立索引。
- 优先级：P0
- 难度：Hard
- 依赖任务：Task 7.1、Task 7.2、Task 4.3
- Subtasks：
  - 读取 sections
  - 切分 chunks
  - 批量生成 embeddings
  - 保存 chunks
  - 更新 paper status

### Task 7.4 实现向量检索

- 目标：根据用户问题检索相关 chunks。
- 输入：queryEmbedding、PaperChunk[]。
- 输出：RetrievedChunk[]。
- 验收标准：本地 fallback 可用；Supabase 可通过 match function 检索。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 7.3
- Subtasks：
  - 创建 cosineSimilarity
  - 创建 retrieve
  - 支持 topK
  - 支持 paperId 过滤
  - 支持 similarity 排序

### Task 7.5 设计引用问答 Prompt

- 目标：要求模型只能基于 context 回答并输出 citations。
- 输入：question、retrievedChunks。
- 输出：RagAnswer JSON。
- 验收标准：回答含 citations、confidence、notFound；无依据时明确说明。
- 优先级：P0
- 难度：Medium
- 依赖任务：Task 7.4
- Subtasks：
  - 创建 `answerWithCitations.ts`
  - 构造 context
  - 要求 citation 编号
  - 要求 evidenceText 复制自 context
  - 要求 notFound

### Task 7.6 创建聊天 API

- 目标：完成 RAG 问答链路。
- 输入：question。
- 输出：answer、citations、confidence。
- 验收标准：POST `/api/papers/[id]/chat` 返回带引用回答。
- 优先级：P0
- 难度：Hard
- 依赖任务：Task 7.5
- Subtasks：
  - 读取 chunks
  - 生成 query embedding
  - 检索 chunks
  - 调用 LLM
  - 校验 citations
  - 保存 chat messages

### Task 7.7 实现 ChatPanel

- 目标：用户可在页面中对论文提问。
- 输入：question。
- 输出：回答与引用来源。
- 验收标准：支持推荐问题、loading、引用展开、未建索引提示。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 7.6
- Subtasks：
  - 创建 ChatPanel
  - 创建 CitationBlock
  - 添加推荐问题
  - 添加建立索引按钮
  - 添加回答 loading
  - 展示 confidence

## Epic 8：图表解释

### Task 8.1 提取 Figure/Table caption

- 目标：从论文文本中识别 Figure 和 Table caption。
- 输入：fullText、pageTexts。
- 输出：FigureCaption[]。
- 验收标准：支持 Figure 1、Fig. 1、Table 1、Supplementary Figure、Extended Data Figure。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 3.3
- Subtasks：
  - 创建 `extractCaptions.ts`
  - 编写正则规则
  - 提取 label
  - 提取 caption
  - 提取 nearbyText
  - 推断 pageNumber

### Task 8.2 设计图表解释 Prompt

- 目标：基于 caption 和 Results 解释图表。
- 输入：captions、Results section。
- 输出：FigureInsight[]。
- 验收标准：说明图表问题、主要结果、支持结论；证据不足时明确说明。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 8.1
- Subtasks：
  - 创建 `explainFigures.ts`
  - 明确 MVP 不直接识别图片
  - 要求不编造
  - 要求 confidence
  - 输出 JSON 数组

### Task 8.3 创建图表解释 API

- 目标：生成并保存 FigureInsight。
- 输入：captions、sections。
- 输出：FigureInsight[]。
- 验收标准：POST `/api/papers/[id]/figure-insights` 可生成图表解释。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 8.2、Task 4.3
- Subtasks：
  - 读取 paper record
  - 提取 captions
  - 调用 AI
  - 校验输出
  - 保存 figureInsights

### Task 8.4 图表解释前端展示

- 目标：在分析页展示图表解释。
- 输入：FigureInsight[]。
- 输出：FigureInsightPanel。
- 验收标准：显示 caption、中文解释、相关结果、页码、confidence 和证据不足提醒。
- 优先级：P1
- 难度：Easy
- 依赖任务：Task 8.3
- Subtasks：
  - 创建 FigureInsightPanel
  - 创建 FigureInsightCard
  - 添加生成按钮
  - 显示 MVP 说明
  - 显示质量提示

## Epic 9：研究启发分析

### Task 9.1 设计研究关联 Prompt

- 目标：分析论文与用户研究方向的关系。
- 输入：userResearchTopic、summary、entities、sections。
- 输出：ResearchRelevance。
- 验收标准：输出相关性总结、方法、基因、代谢物、假设、实验建议和 cautionPoints。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 5.3、Task 6.2
- Subtasks：
  - 创建 `analyzeResearchRelevance.ts`
  - 要求不夸大相关性
  - 区分事实和推测
  - 要求 citation
  - 输出严格 JSON

### Task 9.2 创建研究启发 API

- 目标：根据用户研究方向生成关联分析。
- 输入：userResearchTopic。
- 输出：ResearchRelevance。
- 验收标准：POST `/api/papers/[id]/research-relevance` 可返回分析结果。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 9.1
- Subtasks：
  - 创建 API route
  - 读取 paper record
  - 组合 summary/entities/sections
  - 调用 AI
  - 校验 JSON
  - 保存或返回结果

### Task 9.3 研究启发前端展示

- 目标：用户输入研究方向并获得可操作建议。
- 输入：userResearchTopic。
- 输出：ResearchRelevancePanel。
- 验收标准：支持输入、重新分析、卡片化展示、推测标记、citation 展开。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 9.2
- Subtasks：
  - 创建 ResearchTopicInput
  - 创建 ResearchRelevancePanel
  - 创建 ResearchRelevanceResult
  - 创建 SuggestionList
  - 创建 EvidenceList
  - 标记推测内容

## Epic 10：Markdown 导出

### Task 10.1 实现 Markdown 生成工具

- 目标：将论文分析结果生成 Markdown 阅读卡片。
- 输入：PaperAnalysisBundle。
- 输出：Markdown string。
- 验收标准：包含基本信息、摘要、实体、图表、问答、研究启发和引用证据。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 4.1
- Subtasks：
  - 创建 `exportMarkdown.ts`
  - 设计 Markdown 结构
  - 实体使用表格
  - evidenceText 使用引用块
  - 实验建议使用任务列表
  - 生成安全文件名

### Task 10.2 创建导出按钮

- 目标：用户可在浏览器端下载 `.md` 文件。
- 输入：PaperAnalysisBundle。
- 输出：Markdown 文件。
- 验收标准：点击按钮下载 `BioPaperAI_论文标题_日期.md`。
- 优先级：P1
- 难度：Easy
- 依赖任务：Task 10.1
- Subtasks：
  - 创建 ExportMarkdownButton
  - 使用 Blob 生成文件
  - 触发浏览器下载
  - 集成到论文页 Quick Actions

## Epic 11：质量控制与防幻觉

### Task 11.1 Prompt 层防幻觉规则

- 目标：所有 AI prompt 明确要求不编造、不确定说明、提供 evidenceText。
- 输入：所有 prompt 文件。
- 输出：更新后的 prompt。
- 验收标准：摘要、实体、图表、问答、研究启发 prompt 均包含质量规则。
- 优先级：P0
- 难度：Easy
- 依赖任务：Task 5.1、Task 6.1、Task 7.5、Task 8.2、Task 9.1
- Subtasks：
  - 更新 summarize prompt
  - 更新 entity prompt
  - 更新 answer prompt
  - 更新 figure prompt
  - 更新 research relevance prompt

### Task 11.2 Citation Coverage 检查

- 目标：统计关键结论中有多少带引用。
- 输入：claims、citations。
- 输出：coverage score。
- 验收标准：低于阈值时返回 medium/low 质量标签。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 5.4
- Subtasks：
  - 创建 `checkCitationCoverage.ts`
  - 定义 coverage 计算
  - 定义阈值
  - 返回质量等级

### Task 11.3 Evidence Consistency 检查

- 目标：检查 evidenceText 是否能在原文或 chunks 中匹配。
- 输入：citations、sourceTexts。
- 输出：suspicious 标记。
- 验收标准：匹配不到 evidenceText 时提示 suspicious。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 7.6
- Subtasks：
  - 创建 `checkEvidenceConsistency.ts`
  - 标准化文本
  - 检查包含关系
  - 返回 suspiciousCount

### Task 11.4 质量提示前端组件

- 目标：用绿色、黄色、红色提示 AI 输出质量。
- 输入：score、level。
- 输出：QualityBadge、EvidenceWarning、CitationCoveragePanel。
- 验收标准：摘要、问答、图表、实体、研究启发均可显示质量提示。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 11.2、Task 11.3
- Subtasks：
  - 创建 calculateConfidenceLabel
  - 创建 QualityBadge
  - 创建 EvidenceWarning
  - 创建 CitationCoveragePanel
  - 接入 Summary Tab
  - 接入 ChatPanel
  - 接入 FigureInsightCard
  - 接入 EntityCard
  - 接入 ResearchRelevanceResult

## Epic 12：Supabase 集成

### Task 12.1 安装 Supabase 客户端

- 目标：为真实数据库持久化做准备。
- 输入：npm 包。
- 输出：`@supabase/supabase-js`。
- 验收标准：package.json 中包含依赖；项目可 typecheck。
- 优先级：P1
- 难度：Easy
- 依赖任务：Task 4.4
- Subtasks：
  - 安装依赖
  - 更新 package-lock
  - 验证构建

### Task 12.2 创建 Supabase client 封装

- 目标：区分前端 anon client 和服务端 service role client。
- 输入：环境变量。
- 输出：client.ts、server.ts。
- 验收标准：前端只使用 NEXT_PUBLIC 变量；service role 只在服务端使用。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 12.1
- Subtasks：
  - 创建 `src/lib/supabase/client.ts`
  - 创建 `src/lib/supabase/server.ts`
  - 判断环境变量是否配置
  - 防止 service role 暴露到客户端

### Task 12.3 创建 DB adapter

- 目标：为每张核心表提供读写函数。
- 输入：Supabase client、类型模型。
- 输出：`src/lib/db/*.ts`。
- 验收标准：papers、sections、chunks、summaries、entities、figures、chats 均有 adapter。
- 优先级：P1
- 难度：Hard
- 依赖任务：Task 12.2
- Subtasks：
  - 创建 papers.ts
  - 创建 sections.ts
  - 创建 chunks.ts
  - 创建 summaries.ts
  - 创建 entities.ts
  - 创建 figures.ts
  - 创建 chats.ts
  - 添加错误处理
  - 完成 snake_case 与 camelCase 映射

### Task 12.4 改造 storage 层

- 目标：Supabase 优先，本地 mock store fallback。
- 输入：paperStore、本地 JSON、DB adapters。
- 输出：统一存储接口。
- 验收标准：未配置 Supabase 时本地可用；配置后写入 Supabase。
- 优先级：P1
- 难度：Hard
- 依赖任务：Task 12.3、Task 4.3
- Subtasks：
  - 改造 getPaperRecord
  - 改造 saveUploadedPaperRecord
  - 改造 savePaperSummary
  - 改造 savePaperEntities
  - 改造 savePaperChunks
  - 改造 saveFigureInsights
  - 改造 appendPaperChatMessages
  - Supabase 失败时 fallback

### Task 12.5 Supabase Storage 升级

- 目标：生产环境中持久保存 PDF 原文件。
- 输入：PDF 文件。
- 输出：Supabase Storage fileUrl。
- 验收标准：Vercel 部署后 PDF 文件不会丢失。
- 优先级：P2
- 难度：Medium
- 依赖任务：Task 12.4
- Subtasks：
  - 创建 storage bucket
  - 上传 PDF 到 bucket
  - 保存 public 或 signed URL
  - 设置 bucket 权限
  - 更新上传 API

## Epic 13：README 和简历展示

### Task 13.1 编写高质量 README

- 目标：让别人一眼看懂这是完整 AI 产品项目。
- 输入：项目功能、架构、运行方式、截图。
- 输出：README.md。
- 验收标准：包含截图区、Before/After、功能、产品设计、技术架构、RAG Mermaid、数据模型、本地运行、Roadmap。
- 优先级：P1
- 难度：Medium
- 依赖任务：Epic 2、Epic 7、Epic 11
- Subtasks：
  - 写项目标题和介绍
  - 预留截图
  - 写核心功能
  - 写产品设计
  - 写技术架构
  - 写 Mermaid RAG 流程
  - 写本地运行
  - 写环境变量
  - 写 PM 复盘

### Task 13.2 生成产品经理简历描述

- 目标：为简历和面试准备项目表达。
- 输入：项目亮点和 PM 视角。
- 输出：PRODUCT_MANAGER_RESUME.md。
- 验收标准：包含简洁版、详细版、英文版。
- 优先级：P2
- 难度：Easy
- 依赖任务：Task 13.1
- Subtasks：
  - 写一页简历版
  - 写面试复盘版
  - 写英文简历版
  - 写岗位使用建议

### Task 13.3 生成 Demo 展示脚本

- 目标：为面试、课堂、GitHub Demo 视频准备讲稿。
- 输入：页面流程、项目亮点、追问。
- 输出：DEMO_SCRIPT.md。
- 验收标准：包含 30 秒介绍、3 分钟脚本、5 分钟脚本、页面顺序、常见追问。
- 优先级：P2
- 难度：Easy
- 依赖任务：Task 13.1
- Subtasks：
  - 写电梯介绍
  - 写 3 分钟脚本
  - 写 5 分钟脚本
  - 写页面操作顺序
  - 写追问回答

### Task 13.4 准备 GitHub 截图

- 目标：让项目主页更有吸引力。
- 输入：本地运行页面。
- 输出：docs/images/*.png。
- 验收标准：README 截图可正常显示。
- 优先级：P2
- 难度：Easy
- 依赖任务：Epic 2
- Subtasks：
  - 截首页
  - 截上传页
  - 截分析工作台
  - 截 RAG 问答
  - 截 Markdown 导出

## Epic 14：部署

### Task 14.1 Vercel 部署准备

- 目标：确保项目可部署到 Vercel。
- 输入：Next.js 项目、环境变量。
- 输出：可访问的线上 Demo。
- 验收标准：Vercel 构建通过；首页和 demo 页面可访问。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 13.1
- Subtasks：
  - 检查 build
  - 配置 Vercel project
  - 添加环境变量
  - 验证路由访问
  - 验证 API routes

### Task 14.2 生产环境 Supabase 配置

- 目标：线上环境使用 Supabase 数据库。
- 输入：Supabase 项目、SQL schema、Vercel env。
- 输出：线上持久化可用。
- 验收标准：线上上传论文后可读取 paper record。
- 优先级：P1
- 难度：Medium
- 依赖任务：Epic 12、Task 14.1
- Subtasks：
  - 创建 Supabase project
  - 执行 migration SQL
  - 配置 Vercel env
  - 测试 papers 写入
  - 测试 summaries 写入
  - 测试 chunks 写入

### Task 14.3 部署后回归测试

- 目标：验证线上主流程。
- 输入：线上 URL、测试 PDF。
- 输出：测试记录。
- 验收标准：首页、上传、摘要、实体、RAG、导出都可用。
- 优先级：P1
- 难度：Medium
- 依赖任务：Task 14.2
- Subtasks：
  - 测试首页
  - 测试上传页
  - 测试 PDF 上传
  - 测试摘要生成
  - 测试实体提取
  - 测试 RAG 索引
  - 测试问答
  - 测试 Markdown 导出

## MVP 第一周开发计划

目标：在一周内完成一个可演示的单篇论文 AI 阅读闭环。

### Day 1：项目基础与页面骨架

- 完成 Epic 1 项目初始化
- 完成首页基础版
- 完成上传页基础版
- 完成分析页基础布局
- 使用 mock 数据打通页面跳转

### Day 2：数据模型与 mock store

- 完成 TypeScript 数据模型
- 完成 mock 数据
- 完成本地 paperStore
- 分析页改为读取 PaperAnalysisBundle

### Day 3：PDF 上传与解析

- 完成 UploadDropzone
- 完成 `/api/papers/upload`
- 完成 PDF 解析
- 完成 metadata 和 section detection
- 上传后跳转 `/paper/[id]`

### Day 4：结构化摘要与实体提取

- 完成 AI client 和 generateJson
- 完成摘要 Prompt + API + 前端
- 完成实体 Prompt + API + 前端基础展示

### Day 5：RAG 问答

- 完成 chunkText
- 完成 embedding
- 完成 index API
- 完成 chat API
- 完成 ChatPanel

### Day 6：图表解释、研究启发、Markdown 导出

- 完成 caption 提取
- 完成图表解释 API 和前端
- 完成研究启发 API 和前端
- 完成 Markdown 导出

### Day 7：质量控制、README、展示优化

- 完成 Citation Coverage
- 完成 Evidence Consistency
- 完成 QualityBadge
- 完成 README
- 完成 Demo Script
- 跑通 lint 和 typecheck

## 两周完成计划

目标：完成一个适合 GitHub 展示和线上部署的 AI 产品原型。

### Week 1：MVP 主流程闭环

- 项目初始化
- UI 页面骨架
- PDF 上传与解析
- 数据模型
- 本地 mock store
- 结构化摘要
- 实体提取
- RAG 问答基础版

### Week 2：产品完整度与部署准备

- 图表解释
- 研究启发分析
- Markdown 导出
- 质量控制与防幻觉
- Supabase 集成
- README 与展示脚本
- Vercel 部署
- 截图和 Demo GIF 准备

## 如果只做三天，应该保留哪些功能

目标：三天内做出可展示 MVP，不追求真实完整能力。

必须保留：

- 首页
- 上传页 UI
- 分析结果页
- mock 数据展示
- 结构化摘要展示
- 关键实体展示
- 原文问答 mock 展示
- Markdown 导出 mock
- README

可以暂缓：

- 真实 PDF 解析
- 真实 AI API
- Supabase
- pgvector
- 图表解释真实生成
- 研究启发真实生成
- 质量控制真实计算

推荐三天安排：

- Day 1：项目初始化 + 首页 + 上传页
- Day 2：分析页 + mock 数据 + Tabs
- Day 3：Markdown 导出 + README + 简历描述 + Demo 脚本

## 如果只想做 GitHub 展示版，哪些功能可以 mock

可 mock：

- PDF 上传成功状态
- 论文 metadata
- 结构化摘要
- 关键实体
- 图表解释
- RAG 问答消息
- 研究启发
- Citation Coverage 结果
- Markdown 导出内容
- Supabase 数据

必须真实完成：

- 页面 UI
- 路由结构
- TypeScript 类型
- 数据模型
- mock 数据组织
- README
- 截图
- Demo 脚本

GitHub 展示版重点不是证明模型能力，而是证明：

- 场景选择明确
- 产品流程完整
- 信息架构清晰
- AI 应用设计有质量控制意识
- 后续可以接真实 API

## 如果想做真实可用版，哪些功能必须接入真实 API

必须接入：

- PDF 解析 API
- OpenAI-compatible LLM API
- Embedding API
- Supabase 数据库
- pgvector 检索
- 本地或 Supabase Storage 文件存储

强烈建议接入：

- OCR，用于扫描版 PDF
- Supabase Storage，用于生产环境保存 PDF
- 用户认证，用于保护论文数据
- RLS 策略，用于多用户隔离
- 日志和错误监控
- AI 输出缓存
- 用户反馈机制

真实可用版最低标准：

- 用户上传真实 PDF 后可解析文本
- 摘要和实体由真实模型生成
- RAG 问答基于真实 chunks 和 embeddings
- 数据写入 Supabase
- Markdown 导出真实分析结果
- AI 输出有 citation 和质量提示
- 部署到 Vercel 后主流程可用

## GitHub Issues 拆分建议

建议将每个 Task 拆成一个 Issue，格式如下：

```md
## Goal

一句话说明这个任务要解决什么问题。

## Input

- 输入数据或依赖

## Output

- 产出文件或功能

## Acceptance Criteria

- [ ] 验收点 1
- [ ] 验收点 2
- [ ] `npm run typecheck` 通过
- [ ] `npm run lint` 通过

## Priority

P0 / P1 / P2

## Difficulty

Easy / Medium / Hard

## Dependencies

- #issue-id
```

## 推荐 Milestones

- Milestone 1：MVP UI + Mock Demo
- Milestone 2：PDF Parsing + Local Store
- Milestone 3：AI Summary + Entity Extraction
- Milestone 4：RAG Q&A
- Milestone 5：Quality Control + Export
- Milestone 6：Supabase + Deployment
- Milestone 7：Portfolio Polish
