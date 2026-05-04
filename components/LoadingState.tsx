import { Loader2 } from "lucide-react";

type LoadingStateProps = {
  title?: string;
  description?: string;
};

export function LoadingState({
  title = "正在加载",
  description = "请稍候，BioPaper AI 正在处理数据。"
}: LoadingStateProps) {
  return (
    <div className="mt-5 flex items-center gap-4 rounded-2xl border bg-white/80 p-4">
      <Loader2 className="h-5 w-5 animate-spin text-primary" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs leading-6 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
