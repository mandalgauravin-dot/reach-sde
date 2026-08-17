"use client";

import type { InterviewQuestion } from "@/lib/types";
import { getResources } from "@/data/resources";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ExternalLink } from "lucide-react";
import { useProgress } from "@/lib/progress";

export function InterviewQuestionCard({ question }: { question: InterviewQuestion }) {
  const { isDone, toggle } = useProgress();
  const resources = getResources(question.resourceIds);

  return (
    <Card id={question.id} className="scroll-mt-24">
      <CardContent className="flex items-start gap-3 p-4">
        <Checkbox
          checked={isDone(question.id)}
          onCheckedChange={() => toggle(question.id)}
          className="mt-1"
          aria-label={question.question}
        />
        <div className="min-w-0 flex-1">
          <p className="font-medium">{question.question}</p>
          <p className="mt-1 text-xs text-muted-foreground">{question.category}</p>
          {resources.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {resources.map((r) => (
                <a
                  key={r.id}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  {r.title} <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
