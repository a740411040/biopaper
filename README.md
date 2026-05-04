# BioPaper AI

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL+pgvector-green?style=flat-square&logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/AI-GPT--4o--mini-red?style=flat-square&logo=openai" alt="OpenAI">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License">
</p>

<p align="center">
  <strong>面向生命科学研究者的 AI 文献阅读助手</strong>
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

## 项目简介

BioPaper AI 是一款面向生命科学（生物学、医学、药学、生物信息学）研究者的 AI 文献阅读助手。它能够上传英文生物学论文 PDF，解析论文文本，生成中文结构化阅读卡片，并支持基于原文 Citation 的 RAG 问答、关键生物实体提取、图表说明解释、研究方向关联分析和 Markdown 阅读卡片导出。

### 核心价值

| 传统阅读 | BioPaper AI |
|---------|-------------|
| 英文论文信息密度高，阅读需 1-2 小时 | 数分钟内生成中文结构化卡片 |
| 实验方法链路长，难以快速理解 | 关键实体和方法自动提取 |
| 引用证据分散，需要来回跳转 | RAG 问答附带原文引用，可回溯 |
| 阅读后难以沉淀到知识库 | 一键导出 Markdown 到 Obsidian/Notion |

---

## 技术栈

| 层级 | 技术选型 | 说明 |
|------|---------|------|
| **前端框架** | Next.js 15 App Router | React 19 + TypeScript 5.7 |
| **UI 样式** | Tailwind CSS + shadcn/ui | 现代化响应式设计 |
| **图标库** | Lucide React | 清晰简约的图标系统 |
| **数据库** | Supabase (PostgreSQL) | 关系型数据持久化 |
| **向量检索** | pgvector | 支持 embedding 相似度搜索 |
| **PDF 解析** | pdf-parse | 服务端文本提取 |
| **AI 模型** | OpenAI-compatible API | GPT-4o-mini / GPT-5.5 |
| **RAG** | Chunk → Embedding → Vector Search → Citation | 完整检索增强生成链路 |
| **导出** | Browser-side Markdown | 无需服务端中转 |

---

## 核心功能

### 🧬 PDF 上传与解析
- 支持英文生物学论文 PDF（最大 30MB）
- 自动提取标题、作者、摘要、DOI、年份
- 智能识别章节结构（Abstract/Methods/Results/Discussion）

### 📝 中文结构化摘要
- 研究背景、目的、材料、方法、结果、结论
- 创新点、局限性、关键词
- 所有结论尽量绑定 evidenceText

### 🧪 关键生物实体提取
- 支持类型：Gene、Protein、Metabolite、Species、Tissue、Treatment、Pathway、Method、Phenotype
- 每个实体附带置信度和原文证据

### 📊 Figure/Table 图表解释
- 基于 Figure caption + Results 文本
- 说明图表问题、主要结果、支持结论
- MVP 阶段不直接识别图片内容

### 💬 RAG 原文引用问答
- 基于论文 chunks 做向量检索
- 回答必须附带 Citation（页码 + 章节 + evidenceText）
- 无法回答时明确说明"论文原文中未找到足够依据"

### 🔗 研究方向关联分析
- 输入用户的研究主题
- 输出可借鉴方法、相关实体、可能假设、后续实验建议
- 区分事实和推测，附带 citation

### 📤 Markdown 阅读卡片导出
- 导出适合 Obsidian、Notion、Typora 使用的笔记
- 包含摘要、实体、图表、问答、研究启发

### 🛡️ AI 输出质量控制
- **Citation Coverage**：关键结论中带引用的比例
- **Evidence Consistency**：引用 evidenceText 是否能回溯到原文
- **Confidence Label**：绿/黄/红三色质量提示

---

## 快速开始

### 环境要求

- Node.js 18+
- npm 9+ 或 pnpm 8+

### 1. 克隆仓库

```bash
git clone https://github.com/a740411040/biopaper.git
cd biopaper
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`：

```env
# AI Provider Configuration
AI_API_KEY=your-openai-api-key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_EMBEDDING_MODEL=text-embedding-3-small

# Supabase Configuration (可选，不配置则使用本地 mock store)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

### 5. 本地 Mock Store

不配置 Supabase 时，项目自动使用本地 `.data/` 目录作为 mock store，所有数据保存在本地 JSON 文件中。

---

## 部署说明

### Supabase 数据库部署

1. 创建 Supabase 项目：https://supabase.com

2. 在 **SQL Editor** 中执行数据库迁移：

```sql
-- 复制 supabase/migrations/001_biopaper_core_schema.sql 的内容并执行
```

或者使用 Supabase CLI：

```bash
supabase db push
```

### Vercel 部署

1. 全局安装 Vercel CLI：

```bash
npm install -g vercel
```

2. 登录 Vercel：

```bash
vercel login
```

3. 部署项目：

```bash
vercel
```

4. 配置生产环境变量：

```bash
vercel env add AI_API_KEY
vercel env add AI_BASE_URL
vercel env add AI_MODEL
vercel env add AI_EMBEDDING_MODEL
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
```

5. 生产环境部署：

```bash
vercel --prod
```

### 启用 pgvector

Supabase 项目默认已启用 pgvector 扩展。如遇问题，在 Supabase SQL Editor 中执行：

```sql
create extension if not exists "vector";
```

---

## 数据模型

### papers
论文基本信息表。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| title | text | 论文标题 |
| authors | text[] | 作者列表 |
| journal | text | 期刊名 |
| year | integer | 发表年份 |
| doi | text | DOI |
| abstract | text | 摘要 |
| status | paper_status | 状态：uploaded/parsing/analyzing/completed/failed |
| file_name | text | 文件名 |
| file_url | text | 文件地址 |
| page_count | integer | 页数 |

### paper_sections
论文章节表。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| paper_id | uuid | 关联论文 |
| section_type | paper_section_type | 章节类型 |
| title | text | 章节标题 |
| content | text | 章节内容 |
| page_start | integer | 起始页 |
| page_end | integer | 结束页 |

### paper_chunks
RAG 检索文本块表。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| paper_id | uuid | 关联论文 |
| section_id | uuid | 关联章节 |
| content | text | 块内容 |
| page_number | integer | 页码 |
| token_count | integer | token 数 |
| embedding | vector(1536) | 1536维向量 |

### paper_summaries
结构化摘要表。

| 字段 | 类型 | 说明 |
|------|------|------|
| background | text | 研究背景 |
| objective | text | 研究目的 |
| materials | text | 实验材料 |
| methods | text | 实验方法 |
| results | text | 主要结果 |
| conclusion | text | 结论 |
| innovation | text | 创新点 |
| limitations | text | 局限性 |
| keywords | text[] | 关键词 |

### bio_entities
生物实体表。

| 字段 | 类型 | 说明 |
|------|------|------|
| name | text | 实体名称 |
| type | bio_entity_type | 实体类型 |
| description | text | 描述 |
| evidence_text | text | 原文证据 |
| confidence | numeric | 置信度 0-1 |

### chat_messages
问答消息表。

| 字段 | 类型 | 说明 |
|------|------|------|
| role | chat_role | user/assistant/system |
| content | text | 消息内容 |
| citations | jsonb | 引用列表 |

### research_relevance
研究方向关联分析表。

| 字段 | 类型 | 说明 |
|------|------|------|
| user_research_topic | text | 用户研究主题 |
| relevance_summary | text | 关联性总结 |
| useful_methods | text[] | 可借鉴方法 |
| useful_genes | text[] | 相关基因 |
| follow_up_experiments | text[] | 后续实验建议 |

---

## RAG 检索设计

```
PDF Upload → Text Parsing → Chunking → Embedding → Vector Search → LLM Answer → Citation Display
```

- **Chunk 策略**：按章节优先切分，保留 `sectionTitle`、`pageNumber`、`chunkIndex`
- **Embedding**：使用 `text-embedding-3-small` 模型
- **检索**：使用 cosine similarity，topK=6
- **回答约束**：只能基于 retrieved context 回答，必须附带 citation
- **拒答机制**：原文没有足够依据时，明确返回"未找到足够依据"

---

## 项目结构

```
biopaper/
├── app/                        # Next.js App Router
│   ├── api/                    # API Routes
│   │   └── papers/
│   │       ├── upload/         # PDF 上传
│   │       └── [id]/           # 论文操作 API
│   │           ├── chat/
│   │           ├── summarize/
│   │           ├── extract-entities/
│   │           ├── figure-insights/
│   │           ├── research-relevance/
│   │           └── index/       # RAG 索引
│   ├── paper/[id]/             # 论文分析页
│   ├── upload/                 # 上传页
│   └── page.tsx                # 首页
├── src/
│   ├── components/paper/       # 论文分析组件
│   ├── lib/
│   │   ├── ai/                # AI 调用封装
│   │   │   └── prompts/       # Prompt 模板
│   │   ├── db/                # Supabase DB adapter
│   │   ├── pdf/               # PDF 解析
│   │   ├── rag/               # RAG 工具
│   │   ├── quality/           # 质量控制
│   │   ├── storage/           # 存储层
│   │   └── supabase/         # Supabase 客户端
│   └── types/                 # TypeScript 类型
├── supabase/
│   └── migrations/            # 数据库迁移 SQL
├── .env.example               # 环境变量示例
└── package.json
```

---

## 开发任务

详见 [DEVELOPMENT_TASKS.md](./DEVELOPMENT_TASKS.md)

---

## Roadmap

### 短期计划
- [ ] 支持多篇论文对比
- [ ] 支持文献集合知识库
- [ ] 支持真正多模态图像理解（GPT-4V）
- [ ] 支持 Zotero 导入
- [ ] 支持导出 Word / PDF

### 中长期计划
- [ ] 研究主题下的论文聚类和综述生成
- [ ] 实验方法复用推荐
- [ ] 多论文基因/代谢物/通路交叉分析
- [ ] 用户私有知识库和长期记忆
- [ ] 团队协作和权限系统

---

## 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发流程

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/your-feature`
3. 提交更改：`git commit -m 'Add some feature'`
4. 推送分支：`git push origin feature/your-feature`
5. 创建 Pull Request

### 代码规范

```bash
# 类型检查
npm run typecheck

# ESLint
npm run lint

# 构建
npm run build
```

---

## 许可证

本项目基于 [MIT License](./LICENSE) 开源。

---

## 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [Supabase](https://supabase.com/) - 开源 Firebase 替代
- [shadcn/ui](https://ui.shadcn.com/) - 优秀的 UI 组件库
- [OpenAI](https://openai.com/) - GPT 模型支持

---

<p align="center">
  <strong>BioPaper AI</strong> — 让生命科学文献阅读更高效
</p>
