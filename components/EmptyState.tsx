import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  children?: React.ReactNode;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  children
}: EmptyStateProps) {
  return (
    <Card className="flex min-h-64 flex-col items-center justify-center bg-white/85 p-8 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-primary">
        <Icon className="h-7 w-7" />
      </div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{description}</p>
      {children}
      {actionLabel && actionHref ? (
        <Button asChild className="mt-6">
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      ) : null}
    </Card>
  );
}
