export type ChatMessageInput = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AiClientConfig = {
  apiKey: string;
  baseUrl: string;
  model: string;
};

export function getAiClientConfig(): AiClientConfig {
  const apiKey = process.env.AI_API_KEY;
  const baseUrl = process.env.AI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.AI_MODEL ?? "gpt-4o-mini";

  if (!apiKey) {
    throw new Error("AI_API_KEY 未配置。请在 .env.local 中设置 AI_API_KEY。");
  }

  return {
    apiKey,
    baseUrl: baseUrl.replace(/\/$/, ""),
    model
  };
}

export async function createChatCompletion(input: {
  messages: ChatMessageInput[];
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
}) {
  const config = getAiClientConfig();
  const requestBody: Record<string, unknown> = {
    model: config.model,
    messages: input.messages,
    temperature: input.temperature ?? 0.2,
    max_tokens: input.maxTokens ?? 2200
  };

  if (input.jsonMode !== false) {
    requestBody.response_format = {
      type: "json_object"
    };
  }

  const sendRequest = (body: Record<string, unknown>) =>
    fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`
      },
      body: JSON.stringify(body)
    });

  let response = await sendRequest(requestBody);
  let payload = (await response.json().catch(() => null)) as {
    choices?: Array<{
      message?: {
        content?: string;
      };
    }>;
    error?: {
      message?: string;
    };
  } | null;

  if (!response.ok && /response_format|json_object/i.test(payload?.error?.message ?? "")) {
    const fallbackBody: Record<string, unknown> = { ...requestBody };
    delete fallbackBody.response_format;
    response = await sendRequest(fallbackBody);
    payload = (await response.json().catch(() => null)) as typeof payload;
  }

  if (!response.ok) {
    throw new Error(payload?.error?.message ?? `AI 请求失败：HTTP ${response.status}`);
  }

  const content = payload?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI 响应为空，无法生成回答。");
  }

  return content;
}
