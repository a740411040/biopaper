import type { ChatMessage } from "@/src/types/chat";
import type { BioEntity, BioEntityType } from "@/src/types/entity";
import type { PaperAnalysisBundle } from "@/src/types/api";
import type { Citation, CitationHint } from "@/src/types/paper";

const entityTypeLabels: Record<BioEntityType, string> = {
  gene: "基因",
  protein: "蛋白",
  metabolite: "代谢物",
  species: "物种",
  tissue: "组织/器官",
  treatment: "处理条件",
  pathway: "通路",
  method: "实验方法",
  phenotype: "表型",
  other: "其他"
};

const exportedEntityTypes: BioEntityType[] = [
  "gene",
  "protein",
  "metabolite",
  "species",
  "method",
  "treatment",
  "phenotype"
];

function text(value: string | number | null | undefined, fallback = "原文未明确说明") {
  if (value === null || value === undefined || value === "") return fallback;
  return String(value).trim();
}

function escapeTableCell(value: string | number | null | undefined) {
  return text(value, "").replace(/\|/g, "\\|").replace(/\n/g, "<br />");
}

function formatList(items: string[] | undefined, emptyText = "原文未明确说明") {
  if (!items || items.length === 0) return `- ${emptyText}`;
  return items.map((item) => `- ${item}`).join("\n");
}

function formatTaskList(items: string[] | undefined, emptyText = "暂无后续实验建议") {
  if (!items || items.length === 0) return `- [ ] ${emptyText}`;
  return items.map((item) => `- [ ] ${item}`).join("\n");
}

function formatQuote(value: string) {
  return value
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => `> ${line}`)
    .join("\n");
}

function formatPaperInfo(analysis: PaperAnalysisBundle) {
  const { paper } = analysis;

  return [
    "## 论文基本信息",
    "",
    `- **Title**: ${paper.title}`,
    `- **Authors**: ${paper.authors.length > 0 ? paper.authors.join(", ") : "原文未明确说明"}`,
    `- **Journal**: ${text(paper.journal)}`,
    `- **Year**: ${text(paper.year)}`,
    `- **DOI**: ${text(paper.doi)}`,
    `- **File**: ${text(paper.fileName, "未记录文件名")}`,
    ""
  ].join("\n");
}

function formatSummary(analysis: PaperAnalysisBundle) {
  const { summary } = analysis;

  if (!summary) {
    return ["## 中文结构化摘要", "", "> 尚未生成结构化摘要。", ""].join("\n");
  }

  return [
    "## 中文结构化摘要",
    "",
    `### 研究背景\n${summary.background}`,
    "",
    `### 研究目的\n${summary.objective}`,
    "",
    `### 实验材料\n${summary.materials}`,
    "",
    `### 实验方法\n${summary.methods}`,
    "",
    `### 主要结果\n${summary.results}`,
    "",
    `### 结论\n${summary.conclusion}`,
    "",
    `### 创新点\n${summary.innovation}`,
    "",
    `### 局限性\n${summary.limitations}`,
    "",
    "### 关键词",
    formatList(summary.keywords, "暂无关键词"),
    ""
  ].join("\n");
}

function formatEntitiesByType(entities: BioEntity[], type: BioEntityType) {
  const filtered = entities.filter((entity) => entity.type === type);

  if (filtered.length === 0) {
    return `### ${entityTypeLabels[type]}\n\n暂无。`;
  }

  const rows = filtered.map((entity) => {
    return [
      escapeTableCell(entity.name),
      escapeTableCell(entity.normalizedName),
      escapeTableCell(entity.description),
      escapeTableCell(`p.${entity.pageNumber}`),
      escapeTableCell(entity.confidence.toFixed(2))
    ].join(" | ");
  });

  return [
    `### ${entityTypeLabels[type]}`,
    "",
    "| 名称 | 标准名 | 中文说明 | 页码 | 置信度 |",
    "| --- | --- | --- | --- | --- |",
    ...rows
  ].join("\n");
}

function formatEntities(analysis: PaperAnalysisBundle) {
  return [
    "## 关键实体列表",
    "",
    ...exportedEntityTypes.flatMap((type) => [formatEntitiesByType(analysis.entities, type), ""])
  ].join("\n");
}

function formatFigureInsights(analysis: PaperAnalysisBundle) {
  if (analysis.figureInsights.length === 0) {
    return ["## 图表解释", "", "> 尚未生成图表解释。", ""].join("\n");
  }

  return [
    "## 图表解释",
    "",
    ...analysis.figureInsights.map((figure) => {
      return [
        `### ${figure.figureLabel}`,
        "",
        `- **页码**: p.${figure.pageNumber}`,
        `- **置信度**: ${figure.confidence.toFixed(2)}`,
        "",
        "**Caption**",
        "",
        formatQuote(figure.caption),
        "",
        "**中文解释**",
        "",
        figure.interpretation,
        "",
        "**相关结果**",
        "",
        figure.relatedResults,
        ""
      ].join("\n");
    })
  ].join("\n");
}

function getQuestionAnswerPairs(messages: ChatMessage[]) {
  const pairs: Array<{ question: ChatMessage; answer: ChatMessage }> = [];

  messages.forEach((message, index) => {
    if (message.role !== "user") return;
    const answer = messages.slice(index + 1).find((item) => item.role === "assistant");

    if (answer) {
      pairs.push({
        question: message,
        answer
      });
    }
  });

  return pairs;
}

function formatCitation(citation: Citation) {
  return `- ${citation.sectionTitle} · p.${citation.pageNumber}: ${citation.text}`;
}

function formatChatHighlights(analysis: PaperAnalysisBundle) {
  const pairs = getQuestionAnswerPairs(analysis.chatMessages);

  if (pairs.length === 0) {
    return ["## 原文问答精选", "", "> 暂无问答记录。", ""].join("\n");
  }

  return [
    "## 原文问答精选",
    "",
    ...pairs.map(({ question, answer }, index) => {
      return [
        `### Q${index + 1}. ${question.content}`,
        "",
        answer.content,
        "",
        "**引用来源**",
        "",
        answer.citations.length > 0 ? answer.citations.map(formatCitation).join("\n") : "- 暂无引用来源",
        ""
      ].join("\n");
    })
  ].join("\n");
}

function formatResearchRelevance(analysis: PaperAnalysisBundle) {
  const relevance = analysis.researchRelevance;

  if (!relevance) {
    return ["## 研究启发", "", "> 尚未生成研究关联分析。", ""].join("\n");
  }

  return [
    "## 研究启发",
    "",
    `### 与我的研究的关联\n${relevance.relevanceSummary}`,
    "",
    "### 可借鉴方法",
    formatList(relevance.usefulMethods, "暂无可借鉴方法"),
    "",
    "### 可能假设",
    formatList(relevance.possibleHypotheses, "暂无可能假设"),
    "",
    "### 后续实验建议",
    formatTaskList(relevance.followUpExperiments),
    "",
    "### 注意事项",
    formatList(relevance.cautionPoints, "暂无注意事项"),
    ""
  ].join("\n");
}

function citationHintKey(citation: CitationHint) {
  return `${citation.sectionTitle}|${citation.pageNumber}|${citation.evidenceText}`;
}

function collectEvidence(analysis: PaperAnalysisBundle) {
  const hints: CitationHint[] = [];

  if (analysis.summary?.citationHints) {
    hints.push(...analysis.summary.citationHints);
  }

  analysis.entities.forEach((entity) => {
    hints.push({
      claim: `${entity.name} (${entityTypeLabels[entity.type]})`,
      evidenceText: entity.evidenceText,
      sectionTitle: entity.sectionTitle,
      pageNumber: entity.pageNumber
    });
  });

  analysis.chatMessages.forEach((message) => {
    message.citations.forEach((citation) => {
      hints.push({
        claim: "原文问答引用",
        evidenceText: citation.text,
        sectionTitle: citation.sectionTitle,
        pageNumber: citation.pageNumber
      });
    });
  });

  if (analysis.researchRelevance?.citations) {
    hints.push(...analysis.researchRelevance.citations);
  }

  const seen = new Set<string>();

  return hints.filter((hint) => {
    const key = citationHintKey(hint);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function formatEvidence(analysis: PaperAnalysisBundle) {
  const evidence = collectEvidence(analysis);

  if (evidence.length === 0) {
    return ["## 引用证据", "", "> 暂无引用证据。", ""].join("\n");
  }

  return [
    "## 引用证据",
    "",
    ...evidence.map((item, index) => {
      return [
        `### Evidence ${index + 1}`,
        "",
        `- **Claim**: ${item.claim}`,
        `- **Source**: ${item.sectionTitle} · p.${item.pageNumber}`,
        "",
        formatQuote(item.evidenceText),
        ""
      ].join("\n");
    })
  ].join("\n");
}

export function exportMarkdown(analysis: PaperAnalysisBundle) {
  const generatedAt = new Date().toLocaleString("zh-CN", {
    hour12: false
  });

  return [
    `# ${analysis.paper.title}`,
    "",
    `> Exported by BioPaper AI · ${generatedAt}`,
    "",
    formatPaperInfo(analysis),
    formatSummary(analysis),
    formatEntities(analysis),
    formatFigureInsights(analysis),
    formatChatHighlights(analysis),
    formatResearchRelevance(analysis),
    formatEvidence(analysis)
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .concat("\n");
}

export function createMarkdownFileName(title: string, date = new Date()) {
  const safeTitle = title
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "_")
    .slice(0, 80);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(date.getDate()).padStart(2, "0");
  const day = `${year}-${month}-${dayOfMonth}`;

  return `BioPaperAI_${safeTitle || "paper"}_${day}.md`;
}
