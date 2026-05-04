"use client";

import { FormEvent, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type ResearchTopicInputProps = {
  isLoading: boolean;
  onSubmit: (topic: string) => void;
};

const placeholder = "请输入你的研究方向，例如：我正在研究紫叶酢浆草开闭花过程中的糖代谢和水分转运机制";

export function ResearchTopicInput({ isLoading, onSubmit }: ResearchTopicInputProps) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(topic);
  };

  return (
    <form className="rounded-3xl border bg-white/85 p-5" onSubmit={handleSubmit}>
      <label className="text-sm font-semibold">你的研究方向</label>
      <textarea
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
        placeholder={placeholder}
        className="mt-3 min-h-28 w-full resize-y rounded-2xl border bg-white/70 p-4 text-sm leading-7 outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
      />
      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={isLoading || !topic.trim()}>
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          分析关联
        </Button>
      </div>
    </form>
  );
}
