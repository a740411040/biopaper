import Link from "next/link";
import { Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "首页", href: "/" },
  { label: "上传论文", href: "/upload" },
  { label: "分析样例", href: "/paper/demo" },
  { label: "关于项目", href: "/about" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <Microscope className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">BioPaper AI</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Button asChild size="sm" className="hidden md:inline-flex">
          <Link href="/upload">开始体验</Link>
        </Button>
      </nav>
    </header>
  );
}
