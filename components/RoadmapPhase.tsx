"use client";

import type { Phase, Section, Topic } from "@/lib/types";
import { TopicCard } from "@/components/TopicCard";
import { DsaProblemCard } from "@/components/DsaProblemCard";
import { PriorityBadge } from "@/components/PriorityBadge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function RoadmapPhase({
  phase,
  sections,
  topics,
}: {
  phase: Phase;
  sections: Section[];
  topics: Topic[];
}) {
  const byId = new Map(topics.map((t) => [t.id, t]));
  return (
    <section className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Phase {phase.number}</p>
          <PriorityBadge priority={phase.priority} />
        </div>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">{phase.title}</h2>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          {phase.description} · {phase.estimatedWeeks}
        </p>
      </div>
      <Accordion type="multiple" defaultValue={sections.map((s) => s.id)} className="space-y-3">
        {sections.map((s) => (
          <AccordionItem key={s.id} value={s.id} className="rounded-xl border px-4">
            <AccordionTrigger>
              <div>
                <p>{s.title}</p>
                <p className="text-sm font-normal text-muted-foreground">{s.description}</p>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3">
                {s.topicIds.map((id) => {
                  const topic = byId.get(id);
                  if (!topic) return null;
                  return topic.leetcodeSlug ? (
                    <DsaProblemCard key={id} topic={topic} />
                  ) : (
                    <TopicCard key={id} topic={topic} />
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
