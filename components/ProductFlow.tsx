import { ArrowRight, Bot, Download, FileSearch, FileText, UploadCloud } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  { label: "Upload PDF", description: "上传英文论文", icon: UploadCloud },
  { label: "Parse", description: "解析文本与章节", icon: FileSearch },
  { label: "Summarize", description: "生成中文阅读卡", icon: FileText },
  { label: "Ask with Citations", description: "基于原文问答", icon: Bot },
  { label: "Export", description: "导出 Markdown", icon: Download }
];

export function ProductFlow() {
  return (
    <Card className="bg-white/85 p-5 shadow-sm">
      <div className="grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <div key={step.label} className="relative">
            <div className="h-full rounded-2xl border bg-slate-50/70 p-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold text-slate-400">0{index + 1}</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">{step.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{step.description}</p>
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-300 md:block" />
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
