"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bot, Database, Dna, Loader2 } from "lucide-react";
import type { PaperAnalysisBundle } from "@/src/types/api";
import { ExportMarkdownButton } from "@/src/components/paper/ExportMarkdownButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type PaperQuickActionsProps = {
  analysis: PaperAnalysisBundle;
};

type ActionKey = "summary" | "entities" | "index";

export function PaperQuickActions({ analysis }: PaperQuickActionsProps) {
  const router = useRouter();
  const [pendingAction, setPendingAction] = useState<ActionKey | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const runAction = async (action: ActionKey) => {
    setPendingAction(action);
    setMessage(null);

    const endpoint =
      action === "summary"
        ? `/api/papers/${analysis.paper.id}/summarize`
        : action === "entities"
          ? `/api/papers/${analysis.paper.id}/extract-entities`
          : `/api/papers/${analysis.paper.id}/index`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: action === "index" ? undefined : { "Content-Type": "application/json" },
        body:
          action === "index"
            ? undefined
            : JSON.stringify({
                paperId: analysis.paper.id,
                paperTitle: analysis.paper.title,
                abstract: analysis.paper.abstract,
                sections: analysis.sections
              })
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "操作失败，请稍后重试。");
      }

      setMessage("已完成，正在刷新页面数据。");
      startTransition(() => router.refresh());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "操作失败，请稍后重试。");
    } finally {
      setPendingAction(null);
    }
  };

  const actions = [
    { key: "summary" as const, label: analysis.summary ? "重新生成摘要" : "生成摘要", icon: Bot },
    { key: "entities" as const, label: analysis.entities.length > 0 ? "重新提取实体" : "提取实体", icon: Dna },
    { key: "index" as const, label: analysis.chunks.length > 0 ? "重建 RAG 索引" : "建立 RAG 索引", icon: Database }
  ];

  return (
    <Card className="bg-white/90 p-5 shadow-sm xl:sticky xl:top-[21rem]">
      <p className="text-sm font-semibold text-primary">Quick Actions</p>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">
        常用操作集中在这里，适合录制 Demo 时快速展示完整 AI 工作流。
      </p>
      <div className="mt-5 grid gap-3">
        {actions.map((action) => (
          <Button
            key={action.key}
            type="button"
            variant="outline"
            className="justify-start"
            onClick={() => void runAction(action.key)}
            disabled={pendingAction !== null}
          >
            {pendingAction === action.key ? <Loader2 className="h-4 w-4 animate-spin" /> : <action.icon className="h-4 w-4" />}
            {action.label}
          </Button>
        ))}
        <ExportMarkdownButton analysis={analysis} />
      </div>
      {message ? <p className="mt-4 rounded-2xl bg-muted/50 p-3 text-xs leading-6 text-muted-foreground">{message}</p> : null}
    </Card>
  );
}
