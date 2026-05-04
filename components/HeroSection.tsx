import Link from "next/link";
import { ArrowRight, FileText, Quote, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="paper-grid absolute inset-0 -z-10 opacity-70" />
      <div className="absolute right-0 top-10 -z-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute left-10 top-32 -z-10 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
        <div className="flex flex-col justify-center">
          <Badge variant="accent" className="mb-6 w-fit">
            Life Science RAG · Citation-first Reading
          </Badge>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl">
            把英文生物学论文，转化为可追溯的中文科研阅读卡片。
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            BioPaper AI 面向生命科学研究者，支持 PDF 上传、结构化摘要、关键实体提取、图表解释、基于原文 Citation 的 RAG 问答，以及 Markdown 笔记导出。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/upload">
                上传论文开始体验
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/paper/demo">查看完整分析样例</Link>
            </Button>
          </div>
          <div className="mt-8 grid max-w-2xl gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <div className="rounded-2xl border bg-white/70 p-3">单篇论文 MVP 流程闭环</div>
            <div className="rounded-2xl border bg-white/70 p-3">AI 输出质量控制</div>
            <div className="rounded-2xl border bg-white/70 p-3">Supabase 持久化准备</div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border bg-white/90 p-5 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-700">BioPaper Reading Card</p>
                <p className="text-xs text-muted-foreground">Citation-ready · quality checked</p>
              </div>
              <span className="rounded-full bg-emerald-50 p-3 text-emerald-700">
                <Sparkles className="h-5 w-5" />
              </span>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <FileText className="h-4 w-4 text-blue-700" />
                  结构化摘要
                </div>
                <p className="text-sm leading-7 text-muted-foreground">
                  研究结合 scRNA-seq、spatial transcriptomics 和体内扰动实验，提出 macrophage-derived chemokine programs 可能参与 metastatic niche remodeling。
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border p-4">
                  <Quote className="mb-3 h-5 w-5 text-blue-700" />
                  <p className="text-sm font-semibold">原文 Citation</p>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">Results · p. 7 · evidenceText 可展开核对</p>
                </div>
                <div className="rounded-2xl border p-4">
                  <ShieldCheck className="mb-3 h-5 w-5 text-emerald-700" />
                  <p className="text-sm font-semibold">质量提示</p>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">Citation Coverage + Evidence Consistency</p>
                </div>
              </div>
              <div className="rounded-2xl border-l-4 border-emerald-600 bg-emerald-50 p-4 text-sm leading-7 text-slate-700">
                “Macrophage-derived chemokine programs were associated with invasive tumor states...”
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
