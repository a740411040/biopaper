import { createChatCompletion, type ChatMessageInput } from "@/src/lib/ai/client";

function extractJsonText(text: string) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);

  if (fenced?.[1]) {
    return fenced[1].trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}

export async function generateJson<T>(input: {
  messages: ChatMessageInput[];
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
  validate?: (value: unknown) => value is T;
}) {
  const content = await createChatCompletion({
    messages: input.messages,
    temperature: input.temperature,
    maxTokens: input.maxTokens,
    jsonMode: input.jsonMode
  });

  try {
    const parsed = JSON.parse(extractJsonText(content)) as unknown;

    if (input.validate && !input.validate(parsed)) {
      throw new Error("JSON 结构不符合预期 schema。");
    }

    return parsed as T;
  } catch (error) {
    throw new Error(
      `模型输出不是可解析的 JSON。请降低 temperature，或在 Prompt 中再次强调只输出 JSON。原始错误：${
        error instanceof Error ? error.message : "unknown"
      }`
    );
  }
}
