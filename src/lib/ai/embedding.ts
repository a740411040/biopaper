type EmbeddingResponse = {
  data?: Array<{
    embedding?: number[];
  }>;
  error?: {
    message?: string;
  };
};

export function getEmbeddingConfig() {
  const apiKey = process.env.AI_API_KEY;
  const baseUrl = process.env.AI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.AI_EMBEDDING_MODEL ?? "text-embedding-3-small";

  if (!apiKey) {
    throw new Error("AI_API_KEY 未配置，无法生成 embedding。");
  }

  return {
    apiKey,
    baseUrl: baseUrl.replace(/\/$/, ""),
    model
  };
}

export async function generateEmbeddings(texts: string[]) {
  if (texts.length === 0) {
    return [];
  }

  const config = getEmbeddingConfig();
  const response = await fetch(`${config.baseUrl}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model,
      input: texts
    })
  });
  const payload = (await response.json().catch(() => null)) as EmbeddingResponse | null;

  if (!response.ok) {
    throw new Error(payload?.error?.message ?? `Embedding 请求失败：HTTP ${response.status}`);
  }

  const embeddings = payload?.data?.map((item) => item.embedding);

  if (!embeddings || embeddings.length !== texts.length || embeddings.some((embedding) => !embedding)) {
    throw new Error("Embedding 响应格式不正确，返回数量与输入文本不一致。");
  }

  return embeddings as number[][];
}

export async function generateEmbedding(text: string) {
  const [embedding] = await generateEmbeddings([text]);
  return embedding;
}
