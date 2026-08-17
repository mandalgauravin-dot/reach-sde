"use client";

import type { Topic } from "@/lib/types";
import { getResources } from "@/data/resources";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { PriorityBadge } from "@/components/PriorityBadge";
import { DifficultyBadge } from "@/components/PriorityBadge";
import { ResourceComingSoon } from "@/components/ResourceCard";
import { ExternalLink } from "lucide-react";
import { useProgress } from "@/lib/progress";

export function TopicCard({ topic }: { topic: Topic }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(topic.id);
  const learn = getResources(topic.learnIds ?? topic.resourceIds.slice(0, 2));
  const practice = getResources(topic.practiceIds);
  const interview = getResources(topic.interviewIds);
  const extra = topic.extra;
  const hasLinks = learn.length > 0 || practice.length > 0 || interview.length > 0;

  return (
    <Card id={topic.id} className="scroll-mt-24">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Checkbox
            checked={done}
            onCheckedChange={() => toggle(topic.id)}
            aria-label={`Mark ${topic.title} complete`}
            className="mt-1"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">{topic.title}</CardTitle>
              <PriorityBadge priority={topic.priority} />
              <DifficultyBadge difficulty={topic.difficulty} />
            </div>
            <CardDescription>{topic.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {topic.definition && (
          <p className="text-sm leading-relaxed text-foreground/90">{topic.definition}</p>
        )}

        {extra && Array.isArray(extra.requirements) && (
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <Meta title="Requirements" items={extra.requirements} />
            {extra.classes && <Meta title="Classes to identify" items={extra.classes} />}
            {typeof extra.relationships === "string" && (
              <p><span className="font-medium">Relationships. </span>{extra.relationships}</p>
            )}
            {extra.patterns && <Meta title="Patterns" items={extra.patterns} />}
            {typeof extra.prompt === "string" && (
              <p className="sm:col-span-2 rounded-lg bg-muted/60 p-3">
                <span className="font-medium">Practice prompt. </span>
                {extra.prompt}
              </p>
            )}
            {extra.components && <Meta title="Components" items={extra.components} />}
            {typeof extra.dataflow === "string" && (
              <p><span className="font-medium">Data flow. </span>{extra.dataflow}</p>
            )}
            {typeof extra.scaling === "string" && (
              <p><span className="font-medium">Scaling. </span>{extra.scaling}</p>
            )}
          </div>
        )}

        {hasLinks ? (
          <div className="space-y-3 border-t pt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">More reading</p>
            <ResourceGroup title="Learn" resources={learn} />
            {practice.length > 0 && <ResourceGroup title="Practice" resources={practice} />}
            {interview.length > 0 && <ResourceGroup title="Interview questions" resources={interview} />}
          </div>
        ) : topic.definition ? null : (
          <ResourceComingSoon />
        )}
      </CardContent>
    </Card>
  );
}

function Meta({ title, items }: { title: string; items: string | string[] }) {
  const list = Array.isArray(items) ? items : [items];
  return (
    <div>
      <p className="mb-1 font-medium">{title}</p>
      <ul className="list-disc space-y-0.5 pl-4 text-muted-foreground">
        {list.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function ResourceGroup({ title, resources }: { title: string; resources: ReturnType<typeof getResources> }) {
  if (!resources.length) return null;
  return (
    <div>
      <p className="mb-2 text-xs font-medium text-muted-foreground">{title}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {resources.map((r) => (
          <a
            key={r.id}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm hover:bg-accent"
          >
            <span>
              <span className="font-medium">{r.title}</span>
              <span className="block text-xs text-muted-foreground">{r.provider}</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </a>
        ))}
      </div>
    </div>
  );
}
