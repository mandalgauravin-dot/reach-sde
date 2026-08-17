"use client";

import { PROJECTS } from "@/data/projects";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/lib/progress";

export default function ProjectsPage() {
  const { stats } = useProgress();
  const groups = [
    { level: "beginner" as const, title: "Beginner", blurb: "Ship a running API and auth. That's the bar." },
    { level: "intermediate" as const, title: "Intermediate", blurb: "Pick one or two. Depth beats six CRUD clones." },
    { level: "advanced" as const, title: "Advanced", blurb: "Only after you can defend an intermediate project in an interview." },
  ];

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold tracking-tight">Build projects</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Two strong projects beat six basic CRUD projects. Put the architecture in the README so you can talk about it.
      </p>
      <div className="mt-6">
        <ProgressBar value={stats.byPhase.projects.pct} label="Projects progress" />
      </div>
      <div className="mt-10 space-y-12">
        {groups.map((g) => (
          <section key={g.level}>
            <h2 className="text-xl font-semibold">{g.title}</h2>
            <p className="mb-4 text-sm text-muted-foreground">{g.blurb}</p>
            <div className="space-y-4">
              {PROJECTS.filter((p) => p.level === g.level).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
