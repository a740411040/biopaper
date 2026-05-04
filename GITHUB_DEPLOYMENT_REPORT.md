# BioPaper AI GitHub 推流与部署报告

本文档记录 BioPaper AI 当前工程化改造结果，并说明如何从本地代码推送到 GitHub、配置 Supabase、部署到 Vercel，以及如何排查 `next build`、Storage、RAG 和数据库持久化问题。

## 1. 本轮完成内容

本轮按优先级完成了三件事：

1. 修复 `next build` 卡住的主要代码侧风险。
2. 将 PDF 上传从本地临时文件逐步接入 Supabase Storage。
3. 补齐 Supabase 版 RAG 检索与 research relevance 持久化。

涉及的关键文件：

| 模块 | 文件 |
| --- | --- |
| Next 构建稳定性 | `next.config.ts`、`app/paper/[id]/page.tsx` |
| Supabase Storage 上传 | `src/lib/storage/paperStore.ts`、`.env.example` |
| Supabase RAG 检索 | `src/lib/db/chunks.ts`、`src/lib/rag/retrieve.ts`、`app/api/papers/[id]/chat/route.ts` |
| 研究启发持久化 | `src/lib/db/researchRelevance.ts`、`src/lib/storage/paperStore.ts` |
| Supabase schema | `supabase/migrations/001_biopaper_core_schema.sql` |

## 2. Next Build 处理说明

### 2.1 问题表现

本地多次执行：

```bash
npm run build
```

出现长时间无输出、残留 `node` 进程、CPU 持续占用的问题。该问题更像是 Windows + Next.js build worker / 静态分析阶段的本地构建卡死，而不是 TypeScript 编译错误。

### 2.2 已完成修复

在 `app/paper/[id]/page.tsx` 中增加：

```ts
export const dynamic = "force-dynamic";
```

原因：`/paper/[id]` 是动态文献详情页，页面会读取本地 mock store 或 Supabase。显式声明动态渲染可以避免 Next 在构建阶段尝试将其静态化。

在 `next.config.ts` 中增加：

```ts
experimental: {
  webpackBuildWorker: false
}
```

原因：降低 Windows 本地环境中 webpack build worker 卡住的概率。

### 2.3 当前验证结果

已通过：

```bash
npm run typecheck
npm run lint
```

结果：

```text
TypeScript: passed
ESLint: passed
```

注意：本地 PowerShell 环境中的完整 `npm run build` 仍不建议反复硬等。如果继续卡住，请优先在 WSL、GitHub Actions 或 Vercel 的 Linux 构建环境中验证。

### 2.4 如果 build 仍卡住

建议按顺序排查：

```bash
# 1. 清理残留 node 进程
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# 2. 清理 Next 构建缓存
Remove-Item -LiteralPath .next -Recurse -Force

# 3. 重新执行
npm run build
```

如果 Windows 本地仍卡住，建议直接使用 Vercel 或 WSL 验证：

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

## 3. Supabase Storage 接入说明

### 3.1 上传策略

当前上传逻辑位于：

```text
src/lib/storage/paperStore.ts
```

逻辑如下：

1. 如果 Supabase 已配置，优先上传 PDF 到 Supabase Storage。
2. 默认 bucket 为 `biopaper-pdfs`。
3. 默认私有存储，`fileUrl` 使用 `supabase://bucket/path` 格式保存。
4. 如果 Supabase Storage 上传失败，自动 fallback 到本地 `.data/uploads`。

### 3.2 环境变量

`.env.local` 示例：

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

SUPABASE_STORAGE_BUCKET=biopaper-pdfs
SUPABASE_STORAGE_PUBLIC=false

AI_API_KEY=
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_EMBEDDING_MODEL=text-embedding-3-small
```

说明：

| 变量 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | 前端和服务端都可读取的 Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 前端可用 anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | 服务端写数据库和 Storage 使用，不能暴露给前端 |
| `SUPABASE_STORAGE_BUCKET` | PDF 存储 bucket，默认 `biopaper-pdfs` |
| `SUPABASE_STORAGE_PUBLIC` | 是否使用公开 URL，默认建议 `false` |

### 3.3 Supabase Storage bucket

migration 中已加入 bucket 初始化逻辑：

```sql
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('biopaper-pdfs', 'biopaper-pdfs', false, 31457280, array['application/pdf'])
on conflict (id) do update set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
```

如果你不用 migration，也可以在 Supabase Dashboard 中手动创建：

| 配置项 | 值 |
| --- | --- |
| Bucket name | `biopaper-pdfs` |
| Public bucket | `false` |
| File size limit | `30MB` |
| Allowed MIME types | `application/pdf` |

## 4. Supabase 版 RAG 检索

### 4.1 数据流

RAG 当前流程：

```mermaid
flowchart LR
  A[PDF 文本] --> B[按 section 切分 chunks]
  B --> C[生成 embedding]
  C --> D[写入 paper_chunks]
  E[用户问题] --> F[生成 query embedding]
  F --> G[match_paper_chunks pgvector 检索]
  G --> H[LLM 基于 context 回答]
  H --> I[返回 Citation 与 Evidence]
```

### 4.2 已完成改造

新增或更新：

```text
src/lib/db/chunks.ts
src/lib/rag/retrieve.ts
app/api/papers/[id]/chat/route.ts
```

现在问答 API 会优先调用 Supabase RPC：

```sql
match_paper_chunks(query_embedding, target_paper_id, match_count)
```

如果 Supabase 检索失败，会 fallback 到本地 cosine similarity，保证 MVP 仍可演示。

### 4.3 embedding 维度注意事项

当前 SQL 使用：

```sql
embedding vector(1536)
```

因此建议默认使用：

```env
AI_EMBEDDING_MODEL=text-embedding-3-small
```

如果换成其他维度的 embedding 模型，需要同步修改：

```sql
embedding vector(你的维度)
query_embedding vector(你的维度)
```

## 5. Research Relevance 持久化

### 5.1 已完成改造

新增：

```text
src/lib/db/researchRelevance.ts
```

更新：

```text
src/lib/storage/paperStore.ts
```

现在“这篇论文与我的研究有什么关系”功能会：

1. 调用 AI 生成研究启发。
2. 将结果写入 `research_relevance` 表。
3. 文献详情页重新加载时，从 Supabase 读取最新一条 research relevance。
4. Supabase 写入失败时 fallback 到本地 mock store。

### 5.2 数据表

核心字段：

| 字段 | 说明 |
| --- | --- |
| `user_research_topic` | 用户输入的研究方向 |
| `relevance_summary` | 总体相关性总结 |
| `useful_methods` | 可借鉴实验方法 |
| `useful_genes` | 相关基因或蛋白 |
| `useful_metabolites` | 相关代谢物 |
| `possible_hypotheses` | 可能假设 |
| `follow_up_experiments` | 后续实验建议 |
| `caution_points` | 谨慎点 |
| `citations` | 引用依据 JSON |

## 6. 推送到 GitHub

当前目录此前检测不是 Git 仓库。建议执行：

```bash
git init
git add .
git commit -m "feat: initialize BioPaper AI MVP"
```

创建 GitHub 仓库后：

```bash
git branch -M main
git remote add origin https://github.com/YOUR_NAME/biopaper-ai.git
git push -u origin main
```

### 6.1 推送前检查

请确认不要提交：

```text
.env.local
.data/
.next/
node_modules/
```

如果没有 `.gitignore`，建议至少包含：

```gitignore
node_modules
.next
.data
.env.local
.env*.local
```

### 6.2 GitHub README 截图建议

建议在 README 放这些截图：

| 截图 | 推荐文件名 |
| --- | --- |
| 首页 Hero | `docs/images/home.png` |
| PDF 上传页 | `docs/images/upload.png` |
| 文献分析结果页 | `docs/images/paper-overview.png` |
| Citation-based QA | `docs/images/rag-chat.png` |
| Markdown 导出 | `docs/images/export-markdown.png` |

## 7. Supabase 配置步骤

### 7.1 创建项目

1. 登录 Supabase。
2. 创建新 project。
3. 复制 Project URL、anon key、service role key。
4. 写入 `.env.local`。

### 7.2 执行 SQL migration

在 Supabase SQL Editor 执行：

```text
supabase/migrations/001_biopaper_core_schema.sql
```

确认创建：

```text
papers
paper_sections
paper_chunks
paper_summaries
bio_entities
figure_insights
chat_messages
research_relevance
```

确认扩展：

```sql
create extension if not exists "vector";
```

确认 RPC：

```sql
select * from match_paper_chunks('[0,0,...]'::vector, 'paper-id'::uuid, 6);
```

实际测试时需要传入 1536 维向量。

### 7.3 Storage 检查

确认 bucket：

```text
biopaper-pdfs
```

如果上传失败，请检查：

1. `SUPABASE_SERVICE_ROLE_KEY` 是否配置。
2. bucket 名是否和 `SUPABASE_STORAGE_BUCKET` 一致。
3. PDF 是否超过 30MB。
4. MIME type 是否为 `application/pdf`。

## 8. Vercel 部署步骤

### 8.1 导入项目

1. 打开 Vercel。
2. New Project。
3. 选择 GitHub 上的 `biopaper-ai` 仓库。
4. Framework 选择 Next.js。

### 8.2 配置环境变量

在 Vercel Project Settings 中添加：

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_STORAGE_BUCKET=biopaper-pdfs
SUPABASE_STORAGE_PUBLIC=false

AI_API_KEY=
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_EMBEDDING_MODEL=text-embedding-3-small
```

### 8.3 构建配置

默认配置：

```text
Install Command: npm install
Build Command: npm run build
Output Directory: .next
```

如果 Vercel 构建通过，而 Windows 本地构建卡住，说明问题主要是本地环境或 worker 进程问题，不影响线上部署。

## 9. 上线后功能验证

### 9.1 PDF 上传

1. 打开 `/upload`。
2. 上传英文生物学论文 PDF。
3. 检查 Supabase Storage 是否出现 PDF 文件。
4. 检查 `papers` 和 `paper_sections` 是否写入记录。

### 9.2 摘要生成

1. 打开 `/paper/[id]`。
2. 点击“生成结构化摘要”。
3. 检查 `paper_summaries` 是否写入。
4. 检查每个结论是否有 citation hints。

### 9.3 实体提取

1. 点击“关键实体”。
2. 生成实体。
3. 检查 `bio_entities` 是否写入。
4. 验证 gene、protein、metabolite、species、method 等类型显示正常。

### 9.4 RAG 问答

1. 点击“建立文献索引”。
2. 检查 `paper_chunks` 是否写入 embedding。
3. 在“原文问答”中提问。
4. 检查回答是否包含 citation。
5. 检查证据文本是否来自 chunk 原文。

### 9.5 研究启发

1. 输入研究方向。
2. 点击“分析关联”。
3. 检查 `research_relevance` 是否写入。
4. 刷新页面，确认结果仍可读取。

### 9.6 Markdown 导出

1. 点击“导出 Markdown”。
2. 检查文件名格式。
3. 检查摘要、实体、图表解释、问答、研究启发和 evidence 是否完整。

## 10. 常见问题排查

### 10.1 本地 build 卡住

处理顺序：

```bash
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Remove-Item -LiteralPath .next -Recurse -Force
npm run typecheck
npm run lint
npm run build
```

如果仍卡住：

1. 用 WSL 或 Linux 环境构建。
2. 直接用 Vercel 构建验证。
3. 保留 `dynamic = "force-dynamic"`。
4. 保留 `webpackBuildWorker: false`。

### 10.2 Supabase 写入失败

重点检查：

```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

开发期 schema 暂时关闭复杂 RLS。生产前需要启用用户级 RLS。

### 10.3 RAG 没有引用

排查：

1. 是否点击过“建立文献索引”。
2. `paper_chunks` 是否有 embedding。
3. embedding 维度是否和 SQL 中 `vector(1536)` 一致。
4. `match_paper_chunks` RPC 是否存在。
5. AI Prompt 是否返回了严格 JSON。

### 10.4 PDF 无法解析

MVP 当前主要支持文本型 PDF。扫描版 PDF 需要 OCR，后续可接：

1. Supabase Storage 原文件。
2. OCR 服务。
3. 多模态模型。
4. 页面级 layout parser。

## 11. 面向 GitHub 的项目介绍

BioPaper AI 是一个面向生命科学研究者的 AI 文献阅读助手。它不是简单聊天机器人，而是围绕真实科研阅读流程构建：

```text
PDF Upload -> Text Parsing -> Structured Summary -> Entity Extraction -> RAG QA -> Research Relevance -> Markdown Export
```

项目亮点：

1. 垂直场景明确，聚焦英文生物学论文阅读。
2. 有完整 MVP 用户流程，而不是单点 AI API 调用。
3. 使用 RAG 和 citation-based QA 降低 AI 脱离原文回答的风险。
4. 引入 citation coverage、evidence consistency、confidence 等质量控制机制。
5. 支持 Supabase + pgvector，为真实持久化和向量检索留好扩展路径。

## 12. 面向产品经理简历的描述

可写为：

> 设计并实现 BioPaper AI，一款面向生命科学研究者的 AI 文献阅读助手。将单篇英文论文初读流程拆解为 PDF 上传、文本解析、中文结构化摘要、关键生物实体提取、Citation-based RAG 问答、研究启发分析和 Markdown 阅读卡片导出等核心环节；引入 citation coverage、evidence consistency 和 confidence 提示机制，降低 AI 输出脱离原文和幻觉风险；完成从用户痛点、MVP 范围、信息架构、数据模型到 Supabase + pgvector 技术实现的完整 AI 产品闭环。

## 13. 下一步建议

短期优先级：

1. 在 Vercel 或 WSL 中完成一次干净 `npm run build`。
2. 为 Supabase Storage 私有文件增加 signed URL 预览能力。
3. 增加 `figure_captions` 表，持久化 caption 抽取结果。
4. 增加 OCR 支持，处理扫描版 PDF。
5. 增加 GitHub Actions：`typecheck`、`lint`、`build`。

长期路线：

1. 多篇论文对比。
2. 文献集合知识库。
3. Zotero 导入。
4. 多模态图表理解。
5. 用户账号、RLS 和团队协作。
