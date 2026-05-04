"use client";

import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, FileUp, Loader2, UploadCloud } from "lucide-react";
import type { UploadPaperErrorResponse, UploadPaperResponse } from "@/src/types/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type UploadStatus = "idle" | "validating" | "uploading" | "parsing" | "success" | "error";
type UploadResponse = UploadPaperResponse | UploadPaperErrorResponse;

const MAX_FILE_SIZE = 30 * 1024 * 1024;

const statusText: Record<UploadStatus, string> = {
  idle: "等待上传 PDF",
  validating: "正在校验文件",
  uploading: "正在上传 PDF",
  parsing: "正在解析论文文本并创建文献记录",
  success: "解析完成",
  error: "上传失败"
};

const steps = [
  { key: "uploading", label: "上传 PDF" },
  { key: "parsing", label: "解析文本" },
  { key: "success", label: "创建记录" }
];

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / 1024 / 1024).toFixed(2)} MB`;
}

function validatePdf(file: File) {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

  if (!isPdf) return "只支持上传 .pdf 文件。";
  if (file.size > MAX_FILE_SIZE) return "文件超过 30MB，请压缩后再上传。";
  if (file.size === 0) return "文件为空，请重新选择有效 PDF。";
  return null;
}

function getStepActive(status: UploadStatus, stepKey: string) {
  const order = ["uploading", "parsing", "success"];
  return order.indexOf(status) >= order.indexOf(stepKey);
}

export function UploadDropzone() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const selectFile = (nextFile?: File) => {
    if (!nextFile) return;

    setStatus("validating");
    setError(null);
    setProgress(0);

    const validationError = validatePdf(nextFile);

    if (validationError) {
      setFile(nextFile);
      setError(validationError);
      setStatus("error");
      return;
    }

    setFile(nextFile);
    setStatus("idle");
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  };

  const uploadFile = async () => {
    if (!file) return;

    const validationError = validatePdf(file);

    if (validationError) {
      setError(validationError);
      setStatus("error");
      return;
    }

    setError(null);
    setStatus("uploading");
    setProgress(24);

    try {
      const formData = new FormData();
      formData.append("file", file);
      setProgress(48);

      const response = await fetch("/api/papers/upload", {
        method: "POST",
        body: formData
      });

      setStatus("parsing");
      setProgress(78);

      const result = (await response.json()) as UploadResponse;

      if (!response.ok || !result.ok) {
        throw new Error(!result.ok ? result.error : "上传失败，请稍后重试。");
      }

      setProgress(100);
      setStatus("success");

      window.setTimeout(() => {
        router.push(`/paper/${result.paperId}`);
      }, 650);
    } catch (uploadError) {
      setStatus("error");
      setProgress(0);
      setError(uploadError instanceof Error ? uploadError.message : "上传失败，请稍后重试。");
    }
  };

  const canUpload = file && status !== "uploading" && status !== "parsing" && status !== "success";

  return (
    <Card className="bg-white/90 shadow-soft">
      <CardContent className="p-6 md:p-8">
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-[330px] cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed p-8 text-center transition-all duration-300 ${
            isDragging
              ? "scale-[1.01] border-emerald-500 bg-emerald-50"
              : "border-primary/25 bg-secondary/30 hover:border-primary hover:bg-secondary/55"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={handleInputChange}
          />
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-sm">
            <UploadCloud className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-semibold">拖拽 PDF 到这里，或点击选择文件</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            支持英文生物学论文 PDF，单个文件最大 30MB。上传后会自动解析标题、摘要、DOI、页数和章节结构。
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => {
            const active = getStepActive(status, step.key);

            return (
              <div key={step.key} className={`rounded-2xl border p-4 ${active ? "bg-emerald-50 text-emerald-800" : "bg-muted/40 text-muted-foreground"}`}>
                <p className="text-xs font-semibold">STEP {index + 1}</p>
                <p className="mt-1 text-sm font-semibold">{step.label}</p>
              </div>
            );
          })}
        </div>

        {file ? (
          <div className="mt-6 rounded-2xl border bg-muted/40 p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary">
                  <FileUp className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(file.size)} · PDF 文献
                  </p>
                </div>
              </div>

              {canUpload ? <Button onClick={uploadFile}>上传并解析</Button> : null}

              {status === "uploading" || status === "parsing" ? (
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {statusText[status]}
                </div>
              ) : null}

              {status === "success" ? (
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  解析完成，正在进入分析页
                </div>
              ) : null}
            </div>

            {status !== "idle" && status !== "validating" && status !== "error" ? (
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>{statusText[status]}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white">
                  <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{error}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
