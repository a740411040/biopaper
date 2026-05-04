import Link from "next/link";
import { ArrowRight, BarChart3, Database, FileText, Network, Quote, ShieldCheck } from "lucide-react";
import { BeforeAfterCard } from "@/components/BeforeAfterCard";
import { DemoSection } from "@/components/DemoSection";
import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { MetricCard } from "@/components/MetricCard";
import { ProductFlow } from "@/components/ProductFlow";
import { TechStackGrid } from "@/components/TechStackGrid";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "文献结构化摘要",
    description: "自动拆解研究背景、目的、材料、方法、结果、结论、创新点和局限性，生成中文阅读卡片。",
    icon: FileText
  },
  {
    title: "原文引用问答",
    description: "基于论文 chunks 做 RAG 检索，回答附带页码、章节和 evidenceText，降低脱离原文的幻觉风险。",
    icon: Quote
  },
  {
    title: "关键生物实体提取",
    description: "识别 gene、protein、metabolite、species、method、treatment 和 phenotype，帮助快速建立知识地图。",
    icon: Network
  }
];

const metrics = [
  { label: "核心 AI 模块", value: "6", description: "摘要、实体、图表、问答、研究启发、导出", icon: BarChart3 },
  { label: "可追溯证据链", value: "100%", description: "关键输出尽量绑定 Citation 和 evidenceText", icon: ShieldCheck },
  { label: "持久化准备", value: "8+", description: "Supabase 表覆盖论文、章节、chunks 和分析结果", icon: Database }
];

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <ProductFlow />
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-12 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Product Value</p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            从“读懂论文”到“沉淀可复用研究笔记”。
          </h2>
        </div>
        <BeforeAfterCard />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">Project Highlights</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">适合 GitHub 展示的完整 AI 应用闭环</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/about">
              查看架构说明
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">Tech Stack</p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">工程能力和 AI 产品意识同时可见</h2>
        </div>
        <TechStackGrid />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 pb-20">
        <DemoSection />
      </section>
    </main>
  );
}
