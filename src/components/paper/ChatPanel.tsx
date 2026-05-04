"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, Bot, Database, Loader2, Send, Sparkles, User } from "lucide-react";
import type {
  ChatPaperErrorResponse,
  ChatPaperResponse,
  IndexPaperErrorResponse,
  IndexPaperResponse
} from "@/src/types/api";
import type { RagCitation } from "@/src/types/chat";
import type { Paper } from "@/src/types/paper";
import { calculateConfidenceLabel } from "@/src/lib/quality/calculateConfidenceLabel";
import { RagCitationBlock } from "@/src/components/paper/CitationBlock";
import { EvidenceWarning } from "@/src/components/paper/EvidenceWarning";
import { QualityBadge } from "@/src/components/paper/QualityBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type UiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations: RagCitation[];
  confidence?: number;
  notFound?: boolean;
};

type ChatPanelProps = {
  paper: Paper;
  hasIndex: boolean;
};

const suggestedQuestions = [
  "这篇文章的核心发现是什么？",
  "这篇文章用了哪些实验方法？",
  "文章中有哪些关键基因或蛋白？",
  "作者如何证明主要结论？",
  "这篇文章有哪些局限性？"
];

export function ChatPanel({ paper, hasIndex }: ChatPanelProps) {
  const [indexed, setIndexed] = useState(hasIndex);
  const [isIndexing, setIsIndexing] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const buildIndex = async () => {
    setIsIndexing(true);
    setError(null);

    try {
      const response = await fetch(`/api/papers/${paper.id}/index`, {
        method: "POST"
      });
      const result = (await response.json()) as IndexPaperResponse | IndexPaperErrorResponse;

      if (!response.ok || !result.ok) {
        throw new Error(!result.ok ? result.error : "建立索引失败。");
      }

      setIndexed(true);
    } catch (indexError) {
      setError(indexError instanceof Error ? indexError.message : "建立索引失败。");
    } finally {
      setIsIndexing(false);
    }
  };

  const askQuestion = async (nextQuestion: string) => {
    const trimmed = nextQuestion.trim();

    if (!trimmed) return;

    setError(null);
    setIsAnswering(true);
    setQuestion("");
    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        citations: []
      }
    ]);

    try {
      const response = await fetch(`/api/papers/${paper.id}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: trimmed,
          topK: 6
        })
      });
      const result = (await response.json()) as ChatPaperResponse | ChatPaperErrorResponse;

      if (!response.ok || !result.ok) {
        if (!result.ok && result.needsIndex) {
          setIndexed(false);
        }
        throw new Error(!result.ok ? result.error : "问答失败。");
      }

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.answer,
          citations: result.citations,
          confidence: result.confidence,
          notFound: result.notFound
        }
      ]);
    } catch (chatError) {
      setError(chatError instanceof Error ? chatError.message : "原文问答失败，请稍后重试。");
    } finally {
      setIsAnswering(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(question);
  };

  return (
    <Card className="bg-white/85 p-6">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">原文引用问答</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            系统会先检索论文 chunks，再基于命中的原文片段回答。没有依据时必须明确说明“论文原文中未找到足够依据”。
          </p>
        </div>
        <Button onClick={buildIndex} disabled={isIndexing}>
          {isIndexing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Database className="h-4 w-4" />}
          {indexed ? "重新建立索引" : "建立文献索引"}
        </Button>
      </div>

      {!indexed ? (
        <EvidenceWarning
          className="mb-5"
          level="medium"
          title="还没有建立文献索引"
          description="请先点击“建立文献索引”，系统会切分论文并生成 embeddings，之后问答才能基于原文检索。"
        />
      ) : null}

      {error ? (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700">
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      ) : null}

      <div className="mb-6 flex flex-wrap gap-2">
        {suggestedQuestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => void askQuestion(suggestion)}
            disabled={!indexed || isAnswering}
            className="rounded-full border bg-white/70 px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {messages.length === 0 ? (
          <div className="rounded-3xl border bg-muted/40 p-8 text-center">
            <Sparkles className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="font-semibold">可以开始围绕论文原文提问</p>
            <p className="mt-2 text-sm text-muted-foreground">
              例如询问核心发现、实验方法、关键基因或作者如何证明结论。
            </p>
          </div>
        ) : null}

        {messages.map((message) => {
          const quality = message.role === "assistant" ? calculateConfidenceLabel(message.confidence) : null;
          const shouldWarn = message.role === "assistant" && (message.notFound || message.citations.length === 0 || quality?.level === "low");

          return (
            <div
              key={message.id}
              className={message.role === "user" ? "ml-auto max-w-2xl" : "mr-auto max-w-3xl"}
            >
              <div
                className={
                  message.role === "user"
                    ? "rounded-3xl bg-primary px-5 py-4 text-sm leading-7 text-primary-foreground"
                    : "rounded-3xl border bg-muted/50 px-5 py-4 text-sm leading-7"
                }
              >
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold opacity-90">
                  {message.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  {message.role === "user" ? "你的问题" : "BioPaper AI"}
                  {message.role === "assistant" ? <QualityBadge score={message.confidence ?? 0} /> : null}
                </div>
                {message.content}
              </div>

              {shouldWarn ? (
                <EvidenceWarning
                  className="mt-3"
                  level={message.notFound ? "low" : quality?.level ?? "medium"}
                  title={message.notFound ? "论文原文中未找到足够依据" : "回答证据不足"}
                  description="该回答的引用数量或置信度不足，请回到原文引用片段确认后再使用。"
                />
              ) : null}

              {message.citations.length > 0 ? (
                <div className="mt-3 space-y-3">
                  {message.citations.map((citation) => (
                    <RagCitationBlock key={`${message.id}-${citation.id}`} citation={citation} />
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <form className="mt-8 flex flex-col gap-3 rounded-3xl border bg-white p-3 md:flex-row" onSubmit={handleSubmit}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          disabled={!indexed || isAnswering}
          placeholder={indexed ? "例如：作者如何证明主要结论？" : "请先建立文献索引"}
          className="min-h-11 flex-1 rounded-2xl bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        />
        <Button type="submit" disabled={!indexed || isAnswering || !question.trim()}>
          {isAnswering ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          发送
        </Button>
      </form>
    </Card>
  );
}
