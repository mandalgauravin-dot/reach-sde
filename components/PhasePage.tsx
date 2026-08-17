"use client";

import { useMemo, useState } from "react";
import type { PhaseId } from "@/lib/types";
import { PHASES, sectionsForPhase, topicsForPhase } from "@/data/roadmap";
import { PageShell } from "@/components/PageShell";
import { RoadmapPhase } from "@/components/RoadmapPhase";
import { FilterBar, type Filters } from "@/components/FilterBar";
import { ResourceCard } from "@/components/ResourceCard";
import { getResources } from "@/data/resources";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ProgressBar";
import { DsaPathToggle } from "@/components/DsaPathToggle";

export function PhasePage({
  phaseId,
  featuredResourceIds,
}: {
  phaseId: PhaseId;
  featuredResourceIds?: string[];
}) {
  const phase = PHASES.find((p) => p.id === phaseId)!;
  const { isComplete, stats } = useProgress();
  const [filters, setFilters] = useState<Filters>({ difficulty: "all", freeOnly: false, status: "all" });
  const featured = getResources(featuredResourceIds);

  const topics = useMemo(() => {
    return topicsForPhase(phaseId).filter((t) => {
      if (filters.difficulty !== "all" && t.difficulty !== filters.difficulty) return false;
      if (filters.status === "done" && !isComplete(t)) return false;
      if (filters.status === "todo" && isComplete(t)) return false;
      if (filters.freeOnly && !getResources(t.resourceIds).some((r) => r.free)) return false;
      return true;
    });
  }, [phaseId, filters, isComplete]);

  const sections = sectionsForPhase(phaseId)
    .map((s) => ({ ...s, topicIds: s.topicIds.filter((id) => topics.some((t) => t.id === id)) }))
    .filter((s) => s.topicIds.length);

  const pct = stats.byPhase[phaseId]?.pct ?? 0;

  return (
    <PageShell>
      <div className="sticky top-14 z-20 -mx-4 mb-8 space-y-3 border-b bg-background/90 px-4 py-3 backdrop-blur">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Phase {phase.number}</p>
        <h1 className="text-3xl font-semibold tracking-tight">{phase.title}</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">{phase.description}</p>
        <ProgressBar value={pct} label="Phase progress" />
        {phaseId === "dsa" && <DsaPathToggle />}
        <FilterBar value={filters} onChange={setFilters} />
      </div>
      {sections.length === 0 ? (
        <p className="text-sm text-muted-foreground">No topics match these filters.</p>
      ) : (
        <RoadmapPhase phase={phase} sections={sections} topics={topics} />
      )}
      {featured.length > 0 && (
        <div className="mt-12 border-t pt-8">
          <h2 className="text-lg font-semibold tracking-tight">More reading</h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Books and platforms for this phase. Read the topics above first.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
