import type { ChatMessageInput } from "@/src/lib/ai/client";
import type { RetrievedChunk } from "@/src/lib/rag/retrieve";

export function buildAnswerWithCitationsMessages(input: {
  question: string;
  chunks: RetrievedChunk[];
}): ChatMessageInput[] {
  const context = input.chunks
    .map((chunk, index) => {
      const citationId = `C${index + 1}`;
      return [
        `[${citationId}]`,
        `chunkId: ${chunk.id}`,
        `sectionTitle: ${chunk.sectionTitle}`,
        `pageNumber: ${chunk.pageNumber}`,
        `similarity: ${chunk.similarity.toFixed(4)}`,
        `evidenceText: ${chunk.content}`
      ].join("\n");
    })
    .join("\n\n");

  return [
    {
      role: "system",
      content:
        "你是生物学论文阅读助手。你只能基于给定 context 回答。不要编造实验数据，不要扩展论文之外的事实；不确定就说明论文原文中未找到足够依据。每个重要结论都必须有 citation。输出严格 JSON。"
    },
    {
      role: "user",
      content: `
请基于 context 回答问题。

质量控制规则：
1. 只能基于 context 回答。
2. 如果 context 没有足够依据，answer 必须包含“论文原文中未找到足够依据”，notFound 设为 true。
3. 用中文回答，关键术语保留英文。
4. 每个重要结论后附引用编号，例如 [C1]。
5. citations 中的 evidenceText 必须直接复制自 context，不要改写。
6. 不要编造实验数据、基因、蛋白、代谢物或结论。
7. 如果加入背景知识，必须明确标注“背景知识”，且不能替代论文证据。
8. confidence 反映证据充分度；证据少、相似度低或无法回答时降低 confidence。
9. 输出严格 JSON，不要 Markdown。

JSON 格式：
{
  "answer": "...",
  "citations": [
    {
      "id": "C1",
      "pageNumber": 1,
      "sectionTitle": "Results",
      "evidenceText": "..."
    }
  ],
  "confidence": 0.85,
  "notFound": false
}

问题：
${input.question}

context：
${context || "无可用 context"}
`.trim()
    }
  ];
}
