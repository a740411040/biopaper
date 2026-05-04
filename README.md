# BioPaper AI

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL+pgvector-green?style=flat-square&logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/AI-GPT--4o--mini-red?style=flat-square&logo=openai" alt="OpenAI">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License">
</p>

<p align="center">
  <strong>AI-Powered Life Science Literature Reading Assistant</strong>
</p>

<p align="center">
  <a href="#项目简介">项目简介</a> •
  <a href="#技术栈">技术栈</a> •
  <a href="#核心功能">核心功能</a> •
  <a href="#快速开始">快速开始</a> •
  <a href="#部署说明">部署说明</a> •
  <a href="#数据模型">数据模型</a> •
  <a href="#贡献指南">贡献指南</a>
</p>

---

## 📖 项目简介 | Project Overview

### 中文

BioPaper AI 是一款面向生命科学（生物学、医学、药学、生物信息学）研究者的 AI 文献阅读助手。它能够上传英文生物学论文 PDF，解析论文文本，生成中文结构化阅读卡片，并支持基于原文 Citation 的 RAG 问答、关键生物实体提取、图表说明解释、研究方向关联分析和 Markdown 阅读卡片导出。

### English

BioPaper AI is an AI-powered literature reading assistant for life science researchers (biology, medicine, pharmacy, bioinformatics). It enables uploading English biology paper PDFs, parsing paper text, generating bilingual structured reading cards, and supports RAG-based Q&A with source citations, key biological entity extraction, figure/table explanation, research direction analysis, and Markdown export.

---

## 💡 核心价值 | Core Value

| 传统阅读 | BioPaper AI |
|----------|-------------|
| English papers are information-dense, requiring 1-2 hours to read | Generate bilingual structured cards in minutes |
| Long experimental method chains are hard to quickly understand | Key entities and methods auto-extracted |
| Evidence is scattered across citations, requiring来回跳转 | RAG Q&A with source citations for traceability |
| Difficult to build a knowledge base after reading | One-click Markdown export to Obsidian/Notion |

---

## 🛠️ 技术栈 | Tech Stack

| 层级 | Layer | 技术选型 | Technology | 说明 | Description |
|------|-------|---------|------------|------|-------------|
| **前端框架** | Frontend | Next.js 15 App Router | React 19 + TypeScript 5.7 |
| **UI 样式** | UI | Tailwind CSS + shadcn/ui | Modern responsive design |
| **图标库** | Icons | Lucide React | Clean icon system |
| **数据库** | Database | Supabase (PostgreSQL) | Relational data persistence |
| **向量检索** | Vector Search | pgvector | Embedding similarity search |
| **PDF 解析** | PDF Parsing | pdf-parse | Server-side text extraction |
| **AI 模型** | AI Model | OpenAI-compatible API | GPT-4o-mini / GPT-5.5 |
| **RAG** | RAG | Chunk → Embedding → Vector Search → Citation | Complete RAG pipeline |
| **导出** | Export | Browser-side Markdown | No server-side relay |

---

## 🎯 核心功能 | Core Features

### 🧬 PDF 上传与解析 | PDF Upload & Parsing
- 支持英文生物学论文 PDF（最大 30MB）
- 自动提取标题、作者、摘要、DOI、年份
- 智能识别章节结构（Abstract/Methods/Results/Discussion）

Supports English biology paper PDFs (max 30MB), auto-extracts title, authors, abstract, DOI, year, and intelligently identifies section structure (Abstract/Methods/Results/Discussion).

### 📝 中文结构化摘要 | Bilingual Structured Summary
- 研究背景、目的、材料、方法、结果、结论
- 创新点、局限性、关键词

Research background, objective, materials, methods, results, conclusion, innovation points, limitations, and keywords.

### 🧪 关键生物实体提取 | Key Biological Entity Extraction
- 支持类型：Gene、Protein、Metabolite、Species、Tissue、Treatment、Pathway、Method、Phenotype
- 每个实体附带置信度和原文证据

Supports types: Gene, Protein, Metabolite, Species, Tissue, Treatment, Pathway, Method, Phenotype. Each entity includes confidence score and source evidence.

### 📊 Figure/Table 图表解释 | Figure/Table Explanation
- 基于 Figure caption + Results 文本
- 说明图表问题、主要结果、支持结论

Based on figure captions + results text, explains chart questions, main results, and supporting conclusions.

### 💬 RAG 原文引用问答 | RAG Q&A with Source Citations
- 基于论文 chunks 做向量检索
- 回答必须附带 Citation（页码 + 章节 + evidenceText）
- 无法回答时明确说明"论文原文中未找到足够依据"

Vector search based on paper chunks. Answers must include citations (page number + section + evidence text). Clearly state "Insufficient evidence found in paper" when unable to answer.

### 🔗 研究方向关联分析 | Research Direction Analysis
- 输入用户的研究主题
- 输出可借鉴方法、相关实体、可能假设、后续实验建议
- 区分事实和推测，附带 citation

Input user research topic, output useful methods, related entities, possible hypotheses, follow-up experiment suggestions. Distinguish facts from speculation with citations.

### 📤 Markdown 阅读卡片导出 | Markdown Export
- 导出适合 Obsidian、Notion、Typora 使用的笔记
- 包含摘要、实体、图表、问答、研究启发

Export notes compatible with Obsidian, Notion, Typora. Contains summary, entities, figures, Q&A, and research insights.

### 🛡️ AI 输出质量控制 | AI Output Quality Control
- **Citation Coverage**：关键结论中带引用的比例
- **Evidence Consistency**：引用 evidenceText 是否能回溯到原文
- **Confidence Label**：绿/黄/红三色质量提示

**Citation Coverage**: Proportion of key conclusions with citations. **Evidence Consistency**: Whether cited evidence can be traced back to original text. **Confidence Label**: Green/Yellow/Red quality indicators.

---

## 🚀 快速开始 | Quick Start

### 环境要求 | Requirements

- Node.js 18+
- npm 9+ 或 / or pnpm 8+

### 1. 克隆仓库 | Clone the Repository

```bash
git clone https://github.com/a740411040/biopaper.git
cd biopaper
```

### 2. 安装依赖 | Install Dependencies

```bash
npm install
```

### 3. 配置环境变量 | Configure Environment Variables

```bash
cp .env.example .env.local
```

编辑 Edit `.env.local`：

```env
# AI Provider Configuration
AI_API_KEY=your-openai-api-key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_EMBEDDING_MODEL=text-embedding-3-small

# Supabase Configuration (可选, 不配置则使用本地 mock store)
# Optional - without config, uses local mock store
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. 启动开发服务器 | Start Development Server

```bash
npm run dev
```

打开 Visit [http://localhost:3000](http://localhost:3000)

### 5. 本地 Mock Store | Local Mock Store

不配置 Supabase 时，项目自动使用本地 `.data/` 目录作为 mock store，所有数据保存在本地 JSON 文件中。

Without Supabase configuration, the project automatically uses the local `.data/` directory as mock store, with all data saved in local JSON files.

---

## 🌐 部署说明 | Deployment Guide

### Supabase 数据库部署 | Supabase Database Deployment

1. 创建 Supabase 项目 Create Supabase project：https://supabase.com

2. 在 **SQL Editor** 中执行数据库迁移 Run database migration in **SQL Editor**:

```sql
-- 复制 Copy supabase/migrations/001_biopaper_core_schema.sql 内容 content 并执行 execute
```

或 Or 使用 Supabase CLI：

```bash
supabase db push
```

### Vercel 部署 | Vercel Deployment

1. 全局安装 Install Vercel CLI globally：

```bash
npm install -g vercel
```

2. 登录 Vercel Login to Vercel：

```bash
vercel login
```

3. 部署项目 Deploy project：

```bash
vercel
```

4. 配置生产环境变量 Configure production environment variables：

```bash
vercel env add AI_API_KEY
vercel env add AI_BASE_URL
vercel env add AI_MODEL
vercel env add AI_EMBEDDING_MODEL
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
```

5. 生产环境部署 Deploy to production：

```bash
vercel --prod
```

### 启用 pgvector | Enable pgvector

Supabase 项目默认已启用 pgvector 扩展。如遇问题，在 Supabase SQL Editor 中执行：

pgvector is enabled by default in Supabase. If issues arise, run in Supabase SQL Editor:

```sql
create extension if not exists "vector";
```

---

## 💾 数据模型 | Data Model

### papers — 论文基本信息表 | Paper Basic Info

| 字段 | Field | 类型 | Type | 说明 | Description |
|------|-------|------|------|------|-------------|
| id | uuid | 主键 | Primary key |
| title | text | 论文标题 | Paper title |
| authors | text[] | 作者列表 | Author list |
| journal | text | 期刊名 | Journal name |
| year | integer | 发表年份 | Publication year |
| doi | text | DOI |
| abstract | text | 摘要 | Abstract |
| status | paper_status | 状态 | Status: uploaded/parsing/analyzing/completed/failed |
| file_name | text | 文件名 | File name |
| file_url | text | 文件地址 | File URL |
| page_count | integer | 页数 | Page count |

### paper_sections — 论文章节表 | Paper Sections

| 字段 | Field | 类型 | Type | 说明 | Description |
|------|-------|------|------|------|-------------|
| id | uuid | 主键 | Primary key |
| paper_id | uuid | 关联论文 | Related paper |
| section_type | paper_section_type | 章节类型 | Section type |
| title | text | 章节标题 | Section title |
| content | text | 章节内容 | Section content |
| page_start | integer | 起始页 | Start page |
| page_end | integer | 结束页 | End page |

### paper_chunks — RAG 检索文本块表 | RAG Retrieval Chunks

| 字段 | Field | 类型 | Type | 说明 | Description |
|------|-------|------|------|------|-------------|
| id | uuid | 主键 | Primary key |
| paper_id | uuid | 关联论文 | Related paper |
| section_id | uuid | 关联章节 | Related section |
| content | text | 块内容 | Chunk content |
| page_number | integer | 页码 | Page number |
| token_count | integer | token 数 | Token count |
| embedding | vector(1536) | 1536维向量 | 1536-dim vector |

### paper_summaries — 结构化摘要表 | Structured Summary

| 字段 | Field | 说明 | Description |
|------|-------|------|-------------|
| background | 研究背景 | Research background |
| objective | 研究目的 | Research objective |
| materials | 实验材料 | Experimental materials |
| methods | 实验方法 | Experimental methods |
| results | 主要结果 | Main results |
| conclusion | 结论 | Conclusion |
| innovation | 创新点 | Innovation points |
| limitations | 局限性 | Limitations |
| keywords | 关键词 | Keywords |

### bio_entities — 生物实体表 | Biological Entities

| 字段 | Field | 类型 | Type | 说明 | Description |
|------|-------|------|------|------|-------------|
| name | text | 实体名称 | Entity name |
| type | bio_entity_type | 实体类型 | Entity type |
| description | text | 描述 | Description |
| evidence_text | text | 原文证据 | Source evidence |
| confidence | numeric | 置信度 0-1 | Confidence 0-1 |

### chat_messages — 问答消息表 | Q&A Messages

| 字段 | Field | 类型 | Type | 说明 | Description |
|------|-------|------|------|------|-------------|
| role | chat_role | user/assistant/system |
| content | text | 消息内容 | Message content |
| citations | jsonb | 引用列表 | Citation list |

### research_relevance — 研究方向关联分析表 | Research Relevance

| 字段 | Field | 说明 | Description |
|------|-------|------|-------------|
| user_research_topic | 用户研究主题 | User research topic |
| relevance_summary | 关联性总结 | Relevance summary |
| useful_methods | 可借鉴方法 | Useful methods |
| useful_genes | 相关基因 | Related genes |
| follow_up_experiments | 后续实验建议 | Follow-up experiment suggestions |

---

## 🔍 RAG 检索设计 | RAG Retrieval Design

```
PDF Upload → Text Parsing → Chunking → Embedding → Vector Search → LLM Answer → Citation Display
```

- **Chunk 策略** Chunk Strategy：按章节优先切分，保留 `sectionTitle`、`pageNumber`、`chunkIndex` — Section-first chunking with sectionTitle, pageNumber, chunkIndex preserved
- **Embedding**：使用 `text-embedding-3-small` 模型 — Using `text-embedding-3-small` model
- **检索** Retrieval：使用 cosine similarity，topK=6 — Cosine similarity, topK=6
- **回答约束** Answer Constraints：只能基于 retrieved context 回答，必须附带 citation — Can only answer based on retrieved context, must include citations
- **拒答机制** Refusal Mechanism：原文没有足够依据时，明确返回"未找到足够依据" — Clearly return "Insufficient evidence found" when original text lacks sufficient basis

---

## 📁 项目结构 | Project Structure

```
biopaper/
├── app/                        # Next.js App Router
│   ├── api/                    # API Routes
│   │   └── papers/
│   │       ├── upload/         # PDF 上传 / PDF Upload
│   │       └── [id]/           # 论文操作 API / Paper Operations API
│   │           ├── chat/
│   │           ├── summarize/
│   │           ├── extract-entities/
│   │           ├── figure-insights/
│   │           ├── research-relevance/
│   │           └── index/       # RAG 索引 / RAG Index
│   ├── paper/[id]/             # 论文分析页 / Paper Analysis Page
│   ├── upload/                 # 上传页 / Upload Page
│   └── page.tsx                # 首页 / Home Page
├── src/
│   ├── components/paper/       # 论文分析组件 / Paper Analysis Components
│   ├── lib/
│   │   ├── ai/                # AI 调用封装 / AI Call Wrapper
│   │   │   └── prompts/       # Prompt 模板 / Prompt Templates
│   │   ├── db/                # Supabase DB adapter
│   │   ├── pdf/               # PDF 解析 / PDF Parsing
│   │   ├── rag/               # RAG 工具 / RAG Tools
│   │   ├── quality/           # 质量控制 / Quality Control
│   │   ├── storage/           # 存储层 / Storage Layer
│   │   └── supabase/         # Supabase 客户端 / Supabase Client
│   └── types/                 # TypeScript 类型 / TypeScript Types
├── supabase/
│   └── migrations/            # 数据库迁移 SQL / Database Migration SQL
├── .env.example               # 环境变量示例 / Environment Variable Example
└── package.json
```

---

## 🗺️ 开发任务 | Development Tasks

详见 See [DEVELOPMENT_TASKS.md](./DEVELOPMENT_TASKS.md)

---

## 🛤️ Roadmap

### 短期计划 | Short-term
- [ ] 支持多篇论文对比 | Multi-paper comparison
- [ ] 支持文献集合知识库 | Literature corpus knowledge base
- [ ] 支持真正多模态图像理解（GPT-4V）| True multimodal image understanding (GPT-4V)
- [ ] 支持 Zotero 导入 | Zotero import
- [ ] 支持导出 Word / PDF | Word / PDF export

### 中长期计划 | Medium to Long-term
- [ ] 研究主题下的论文聚类和综述生成 | Paper clustering and review generation by research topic
- [ ] 实验方法复用推荐 | Experimental method reuse recommendation
- [ ] 多论文基因/代谢物/通路交叉分析 | Multi-paper gene/metabolite/pathway cross-analysis
- [ ] 用户私有知识库和长期记忆 | User private knowledge base and long-term memory
- [ ] 团队协作和权限系统 | Team collaboration and permission system

---

## 🤝 贡献指南 | Contributing

欢迎提交 Issue 和 Pull Request！ | Issues and Pull Requests are welcome!

### 开发流程 | Development Process

1. Fork 本仓库 | Fork this repository
2. 创建特性分支 | Create feature branch：`git checkout -b feature/your-feature`
3. 提交更改 | Commit changes：`git commit -m 'Add some feature'`
4. 推送分支 | Push branch：`git push origin feature/your-feature`
5. 创建 Pull Request

### 代码规范 | Code Standards

```bash
# 类型检查 / Type check
npm run typecheck

# ESLint
npm run lint

# 构建 / Build
npm run build
```

---

## 📄 许可证 | License

本项目基于 | This project is based on [MIT License](./LICENSE) 开源 | open source.

---

## 🙏 致谢 | Acknowledgments

- [Next.js](https://nextjs.org/) - React 框架 | React framework
- [Supabase](https://supabase.com/) - 开源 Firebase 替代 | Open source Firebase alternative
- [shadcn/ui](https://ui.shadcn.com/) - 优秀的 UI 组件库 | Excellent UI component library
- [OpenAI](https://openai.com/) - GPT 模型支持 | GPT model support

---

<p align="center">
  <strong>BioPaper AI</strong> — 让生命科学文献阅读更高效 | Making Life Science Literature Reading More Efficient
</p>
