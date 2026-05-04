import type { ChatMessageInput } from "@/src/lib/ai/client";
import type { FigureCaption, Paper, PaperSection } from "@/src/types/paper";

export type ExplainFiguresPromptInput = {
  paper: Paper;
  abstract: string;
  captions: FigureCaption[];
  sections: PaperSection[];
};

function getResultsText(sections: PaperSection[]) {
  return sections
    .filter((section) => section.sectionType === "results" || /results/i.test(section.title))
    .map((section) => `## ${section.title}\nPage range: ${section.pageStart}-${section.pageEnd}\n${section.content}`)
    .join("\n\n")
    .slice(0, 14000);
}

export function buildExplainFiguresMessages(input: ExplainFiguresPromptInput): ChatMessageInput[] {
  const captionsText = input.captions
    .map((caption, index) => {
      return [
        `# Caption ${index + 1}`,
        `label: ${caption.label}`,
        `type: ${caption.type}`,
        `pageNumber: ${caption.pageNumber}`,
        `caption: ${caption.caption}`,
        `nearbyText: ${caption.nearbyText}`
      ].join("\n");
    })
    .join("\n\n");

  return [
    {
      role: "system",
      content:
        "你是 BioPaper AI 的生物学论文图表解释助手。MVP 阶段你不能直接看图片，只能基于 caption、nearbyText 和 Results 文本解释。不要编造；不确定就说明；事实和推断必须区分；输出严格 JSON 数组。"
    },
    {
      role: "user",
      content: `
请解释论文中的 Figure/Table。

质量控制要求：
1. 用中文解释图表。
2. 只能基于 caption、nearbyText 和 Results 文本，不要编造图片中没有的信息。
3. 说明该图表想回答的问题、主要结果、支持的论文结论。
4. 如果证据不足，明确写“仅根据 caption 无法判断”。
5. 推断内容必须标注“推断”。
6. 保留 gene、protein、metabolite、treatment 名称英文原文。
7. confidence 反映证据充分度；只有 caption、没有 Results 支持时降低 confidence。
8. 输出严格 JSON 数组，不要 Markdown。

对象格式：
{
  "figureLabel": "Figure 1",
  "caption": "...",
  "interpretation": "...",
  "relatedResults": "...",
  "pageNumber": 1,
  "confidence": 0.8
}

论文标题：
${input.paper.title}

摘要：
${input.abstract || "原文未明确说明"}

Results 文本：
${getResultsText(input.sections) || "原文未明确说明"}

Captions：
${captionsText || "未识别到 caption"}
`.trim()
    }
  ];
}
