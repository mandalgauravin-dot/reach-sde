"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHASES } from "@/data/roadmap";
import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progress";

export function Sidebar() {
  const pathname = usePathname();
  const { stats } = useProgress();

  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-56 shrink-0 overflow-y-auto lg:block">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Phases</p>
      <nav className="grid gap-1">
        {PHASES.map((p) => {
          const pct = stats.byPhase[p.id]?.pct ?? 0;
          const active = pathname === p.href || pathname.startsWith(p.href + "/");
          return (
            <Link
              key={p.id}
              href={p.href}
              className={cn(
                "rounded-lg border px-3 py-2 text-sm transition-colors",
                active ? "border-foreground/20 bg-accent" : "border-transparent hover:bg-accent/60"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">{p.shortTitle}</span>
                <span className="tabular-nums text-xs text-muted-foreground">{pct}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-foreground/70" style={{ width: `${pct}%` }} />
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
