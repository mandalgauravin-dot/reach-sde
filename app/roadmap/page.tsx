"use client";

import { useMemo, useState } from "react";
import { PHASES, ALL_TOPICS, sectionsForPhase, topicsForPhase } from "@/data/roadmap";
import { PageShell } from "@/components/PageShell";
import { RoadmapPhase } from "@/components/RoadmapPhase";
import { FilterBar, type Filters } from "@/components/FilterBar";
import { getResources } from "@/data/resources";
import { useProgress } from "@/lib/progress";
import Link from "next/link";

export default function RoadmapPage() {
  const { isComplete } = useProgress();
  const [filters, setFilters] = useState<Filters>({ difficulty: "all", freeOnly: false, status: "all" });

  const filtered = useMemo(() => {
    return ALL_TOPICS.filter((t) => {
      if (filters.difficulty !== "all" && t.difficulty !== filters.difficulty) return false;
      if (filters.status === "done" && !isComplete(t)) return false;
      if (filters.status === "todo" && isComplete(t)) return false;
      if (filters.freeOnly) {
        const res = getResources(t.resourceIds);
        if (!res.some((r) => r.free)) return false;
      }
      return true;
    });
  }, [filters, isComplete]);

  return (
    <PageShell>
      <div className="sticky top-14 z-20 -mx-4 mb-8 border-b bg-background/90 px-4 py-3 backdrop-blur">
        <h1 className="text-2xl font-semibold tracking-tight">Roadmap</h1>
        <p className="text-sm text-muted-foreground">Learn in this order. Filter if you are catching up.</p>
        <div className="mt-3">
          <FilterBar value={filters} onChange={setFilters} />
        </div>
      </div>
      <div className="space-y-16">
        {PHASES.map((phase) => {
          const topics = topicsForPhase(phase.id).filter((t) => filtered.some((f) => f.id === t.id));
          const sections = sectionsForPhase(phase.id)
            .map((s) => ({ ...s, topicIds: s.topicIds.filter((id) => topics.some((t) => t.id === id)) }))
            .filter((s) => s.topicIds.length);
          if (!sections.length) return null;
          return (
            <div key={phase.id}>
              <div className="mb-3 text-sm">
                <Link href={phase.href} className="text-muted-foreground hover:text-foreground">
                  Open {phase.shortTitle} →
                </Link>
              </div>
              <RoadmapPhase phase={phase} sections={sections} topics={topics} />
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
