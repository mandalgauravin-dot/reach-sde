"use client";

import Link from "next/link";
import { PHASES } from "@/data/roadmap";
import { PageShell } from "@/components/PageShell";
import { ProgressRing } from "@/components/ProgressRing";
import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export default function ProgressPage() {
  const { stats } = useProgress();

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold tracking-tight">Progress</h1>
      <p className="mt-2 text-muted-foreground">Stored only in this browser (localStorage). No account required.</p>

      <div className="mt-8 flex flex-wrap items-center gap-8 rounded-xl border p-6">
        <ProgressRing value={stats.pct} size={120} />
        <div>
          <p className="text-sm text-muted-foreground">Overall progress</p>
          <p className="text-3xl font-semibold">{stats.pct}%</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {stats.done} of {stats.total} topics completed
          </p>
          <Button asChild className="mt-4" variant="outline" size="sm">
            <Link href="/plan">Generate my plan</Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 space-y-5">
        {PHASES.map((p) => {
          const s = stats.byPhase[p.id];
          return (
            <Link key={p.id} href={p.href} className="block">
              <ProgressBar value={s.pct} label={p.title} detail={`${s.done}/${s.total} · ${s.pct}%`} />
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
