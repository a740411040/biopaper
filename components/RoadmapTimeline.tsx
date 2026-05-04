import { CheckCircle2, CircleDashed } from "lucide-react";

const roadmap = [
  { title: "MVP 原型", description: "上传、解析、摘要、实体、RAG 问答、Markdown 导出", done: true },
  { title: "Supabase 持久化", description: "papers、sections、chunks、summaries、entities 等核心表", done: true },
  { title: "质量控制层", description: "Citation Coverage、Evidence Consistency、Confidence Label", done: true },
  { title: "Supabase Storage", description: "生产环境 PDF 文件持久化与权限策略", done: false },
  { title: "多模态图表理解", description: "直接识别论文图片、图注和图中数据关系", done: false }
];

export function RoadmapTimeline() {
  return (
    <div className="space-y-4">
      {roadmap.map((item, index) => (
        <div key={item.title} className="flex gap-4 rounded-3xl border bg-white/85 p-5">
          <div className="flex flex-col items-center">
            {item.done ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <CircleDashed className="h-5 w-5 text-slate-400" />}
            {index < roadmap.length - 1 ? <span className="mt-2 h-full w-px bg-border" /> : null}
          </div>
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="mt-1 text-sm leading-7 text-muted-foreground">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
