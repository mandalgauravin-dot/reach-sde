"use client";

import type { Project } from "@/lib/types";
import { getResources } from "@/data/resources";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { PriorityBadge, DifficultyBadge } from "@/components/PriorityBadge";
import { ExternalLink } from "lucide-react";
import { useProgress } from "@/lib/progress";

export function ProjectCard({ project }: { project: Project }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(project.id);
  const resources = getResources(project.resourceIds);

  return (
    <Card id={project.id} className="scroll-mt-24">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Checkbox checked={done} onCheckedChange={() => toggle(project.id)} className="mt-1" aria-label={project.title} />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle>{project.title}</CardTitle>
              <DifficultyBadge difficulty={project.level} />
              <PriorityBadge priority={project.priority} />
            </div>
            <CardDescription>
              <span className="font-medium text-foreground">What to build. </span>
              {project.whatToBuild}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p>
          <span className="font-medium">Skills. </span>
          {project.skills.join(" · ")}
        </p>
        <p>
          <span className="font-medium">Suggested stack. </span>
          {project.stack.join(" · ")}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {resources.map((r) => (
            <a
              key={r.id}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border px-3 py-2 hover:bg-accent"
            >
              <span>
                {r.title}
                <span className="block text-xs text-muted-foreground">{r.provider}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
