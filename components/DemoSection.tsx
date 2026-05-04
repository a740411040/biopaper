import Link from "next/link";
import { ArrowRight, CheckCircle2, MousePointer2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function DemoSection() {
  return (
    <Card className="overflow-hidden bg-slate-950 text-white shadow-soft">
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="p-8 md:p-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm">
            <Play className="h-4 w-4 text-emerald-300" />
            Demo GIF Ready
          </div>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            一条清晰的录屏脚本，展示完整 AI 产品闭环。
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            从上传 PDF 到生成摘要、提问、查看 Citation、导出 Markdown，所有关键路径都适合录制成 30-60 秒 Demo GIF。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/upload">
                开始上传
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
              <Link href="/paper/demo">查看分析样例</Link>
            </Button>
          </div>
        </div>
        <div className="border-t border-white/10 bg-white/[0.03] p-6 lg:border-l lg:border-t-0">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-4">
            {["Upload PDF", "Generate Summary", "Ask with Citations", "Quality Check", "Export Markdown"].map((item, index) => (
              <div key={item} className="flex items-center gap-3 border-b border-white/10 py-4 last:border-b-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-200">
                  {index === 0 ? <MousePointer2 className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                </span>
                <div>
                  <p className="text-sm font-semibold">{item}</p>
                  <p className="text-xs text-slate-400">Step {index + 1} · screen-record friendly</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
