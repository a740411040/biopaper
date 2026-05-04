import { CheckCircle2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const beforeItems = ["英文论文信息密度高", "实验方法链路长", "引用证据分散", "读完难以沉淀笔记"];
const afterItems = ["中文结构化阅读卡", "关键实体和图表解释", "RAG 问答附带 Citation", "一键导出 Markdown 笔记"];

export function BeforeAfterCard() {
  return (
    <Card className="overflow-hidden bg-white/85 shadow-sm">
      <div className="grid md:grid-cols-2">
        <div className="border-b bg-slate-50/70 p-6 md:border-b-0 md:border-r">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Before</p>
          <h3 className="mt-3 text-2xl font-semibold">传统论文阅读</h3>
          <div className="mt-5 space-y-3">
            {beforeItems.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-3 text-sm text-slate-600">
                <XCircle className="h-4 w-4 shrink-0 text-slate-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-emerald-50/70 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">After</p>
          <h3 className="mt-3 text-2xl font-semibold">BioPaper AI 工作流</h3>
          <div className="mt-5 space-y-3">
            {afterItems.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-3 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
