# BioPaper AI 产品经理简历项目描述

本文档用于将 BioPaper AI 项目整理为适合产品经理、AI 产品经理、技术产品经理岗位展示的简历与面试材料。

## 一、简洁版

适合放入一页简历的项目经历模块。

### BioPaper AI｜面向生命科学研究者的 AI 文献阅读助手

项目定位：基于 PDF 解析、RAG 和 citation-based QA 的 AI 文献阅读工具，帮助生命科学研究者快速理解英文论文并生成可追溯的中文阅读卡片。

- 拆解单篇英文文献初读流程，将用户任务重构为 PDF 上传、文本解析、结构化摘要、关键实体提取、原文引用问答和 Markdown 导出，形成完整 MVP 产品闭环。
- 设计 citation-based QA 机制，通过 chunking、embedding、vector search 和 RAG，将 AI 回答绑定到原文页码、章节和 evidenceText，降低回答脱离论文原文的风险。
- 围绕生命科学研究者场景设计核心功能，覆盖文献初筛、实验方法理解、基因/蛋白/代谢物提取、图表说明解释和研究启发生成。
- 引入 citation coverage、evidence consistency、confidence label 等质量提示机制，用产品化方式提升 AI 输出的可解释性和可信度。

## 二、详细版

适合面试时进行项目复盘和展开说明。

### 项目背景

生命科学论文通常信息密度高、英文术语多、实验链路长。研究者阅读一篇英文论文往往需要 1 到 2 小时，且需要在摘要、方法、结果、图表和补充材料之间反复跳转。传统 AI 摘要虽然能提高效率，但容易缺少原文证据，存在幻觉和不可追溯问题。

### 目标用户

BioPaper AI 面向生命科学、生物医学、药学、生信方向的研究生、科研人员，以及需要快速判断论文价值、整理阅读笔记或进行课题调研的用户。

### 核心痛点

- 英文论文初读成本高，术语密集，阅读链路长。
- 实验方法、结果和图表之间关系复杂，难以快速建立结构。
- 关键基因、蛋白、代谢物、物种、实验方法等信息分散。
- AI 总结缺少 citation，用户难以判断可信度。
- 阅读结果难以沉淀到 Obsidian、Notion 或个人知识库。

### 解决方案

设计 BioPaper AI，将单篇论文阅读拆解为：

```text
上传 PDF → 解析文本 → 生成中文结构化摘要 → 提取关键实体 → 基于原文问答 → 生成研究启发 → 导出 Markdown 阅读卡片
```

产品通过 RAG 和 citation-based QA 机制，让 AI 回答尽量绑定原文 evidenceText、页码和章节，帮助用户在提升阅读效率的同时保留证据追溯路径。

### MVP 功能

- PDF 上传与文本解析
- 中文结构化摘要
- 关键实体提取
- Figure caption 与 Results 解释
- RAG 原文引用问答
- 研究方向关联分析
- Markdown 阅读卡片导出
- AI 输出质量提示

### 产品流程

用户上传英文论文 PDF 后，系统解析论文标题、摘要、DOI 和章节结构；随后用户可生成结构化摘要、提取实体、建立 RAG 索引并进行引用式问答；最后可输入自己的研究方向，生成可借鉴方法、可能假设和后续实验建议，并导出 Markdown 阅读卡片。

### 技术协作理解

项目采用 Next.js、TypeScript、Tailwind CSS、Supabase、PostgreSQL + pgvector 和 OpenAI-compatible API。产品设计中将 RAG pipeline 拆解为 PDF parsing、chunking、embedding、vector search、LLM answer 和 citation display，便于与工程实现对齐。

### 指标设计

- PDF 解析成功率
- 结构化摘要生成成功率
- RAG 问答命中率
- Citation Coverage：关键结论中带引用的比例
- Evidence Consistency：引用 evidenceText 可回溯到原文的比例
- Markdown 导出使用率
- 用户从上传 PDF 到生成第一张阅读卡片的时间

### 项目结果

完成了一个可展示的 AI 产品原型，覆盖从用户痛点、信息架构、核心流程、数据模型、RAG 架构、防幻觉机制到前端 UI 的完整设计与实现，适合用于 GitHub 展示和产品经理面试项目复盘。

### 复盘与迭代

后续可扩展多篇论文对比、文献集合知识库、Zotero 导入、多模态图像理解、Word/PDF 导出和团队协作能力。项目的关键复盘是：科研场景中的 AI 产品不能只追求“生成答案”，更要重视证据链、可信度提示和用户回到原文核查的路径。

## 三、英文版

适合 LinkedIn、英文简历或外企岗位申请。

### BioPaper AI｜AI Literature Reading Assistant for Life Science Researchers

BioPaper AI is an AI-powered literature reading assistant designed for life science researchers. It helps users upload English biology papers, generate Chinese structured reading cards, ask citation-grounded questions, extract key biological entities, and export research notes in Markdown.

- Defined the MVP around a single-paper research reading workflow, breaking the experience into PDF upload, text parsing, structured summarization, entity extraction, citation-based QA, and Markdown export.
- Designed a citation-based RAG workflow using chunking, embeddings, vector search, LLM answering, and citation display to reduce the risk of AI responses drifting away from the original paper.
- Built product features for life science research scenarios, including method extraction, gene/protein/metabolite identification, figure caption interpretation, and research relevance analysis.
- Introduced AI quality-control mechanisms such as citation coverage, evidence consistency, and confidence labels to improve explainability and help users verify model outputs.
- Collaborated from a technical product perspective across information architecture, data models, Supabase persistence, pgvector-based retrieval, and OpenAI-compatible API integration.

### 可选英文项目标题

- AI Product Manager Project: BioPaper AI
- Technical Product Manager Project: Citation-grounded Literature Reading Assistant
- Product Manager Portfolio Project: RAG-based Research Workflow Assistant

## 四、简历使用建议

### 如果简历篇幅有限

使用“简洁版”的项目名称、项目定位和 3 到 4 条 bullet 即可。重点突出 MVP、RAG、citation-based QA、防幻觉和科研场景。

### 如果用于面试复盘

使用“详细版”的结构，从项目背景讲到目标用户、痛点、解决方案、指标和复盘，能够体现完整产品思维。

### 如果投递 AI Product Manager 岗位

建议重点强调：

- 垂直场景明确，不是泛化聊天机器人。
- 具备 RAG、Citation、Evidence Consistency 等 AI 应用质量控制意识。
- 能从用户流程、信息架构、数据模型和工程实现之间建立映射。

### 如果投递 Technical Product Manager 岗位

建议重点强调：

- 能理解 PDF parsing、chunking、embedding、vector search、LLM JSON output 等技术链路。
- 能将复杂 AI pipeline 拆解为可实现、可验证、可迭代的产品模块。
- 能围绕准确性、可追溯性和可用性设计产品机制。
