"use client";

import type { Topic } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { leetcodeUrl, relatedProgressId, relatedRequired } from "@/lib/dsa";
import { companiesForSlug } from "@/data/leetcode-companies";

export function DsaProblemCard({ topic }: { topic: Topic }) {
  const { isDone, toggle, dsaPath, dsaCold, setSolvedCold, isComplete } = useProgress();
  const slug = topic.leetcodeSlug!;
  const related = topic.relatedProblems ?? [];
  const coreDone = isDone(topic.id);
  const solvedCold = dsaCold.has(topic.id);
  const showRelated = dsaPath === "learn" || (dsaPath === "refresh" && coreDone);
  const drillsRequired = relatedRequired(dsaPath, coreDone, solvedCold);
  const patternDone = isComplete(topic);
  const showColdPrompt = dsaPath === "refresh" && coreDone;

  const relatedDoneCount = related.filter((r) => isDone(relatedProgressId(topic.id, r.id))).length;

  return (
    <Card id={topic.id} className="scroll-mt-24">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Checkbox
            checked={coreDone}
            onCheckedChange={() => toggle(topic.id)}
            aria-label={`Mark ${topic.title} solved`}
            className="mt-1"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">
                <a
                  href={leetcodeUrl(slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  {topic.title}
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              </CardTitle>
              {topic.lcDifficulty && <LcBadge level={topic.lcDifficulty} />}
              {patternDone && <Badge className="border-0 bg-emerald-600/15 text-emerald-700 dark:text-emerald-400">Done</Badge>}
            </div>
            <CompanyTags slug={slug} />
            <CardDescription>{topic.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {topic.takeaway && (
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Takeaway</p>
            <p className="text-sm leading-relaxed text-foreground/90">{topic.takeaway}</p>
          </div>
        )}

        {showColdPrompt && (
          <div className="rounded-lg border bg-muted/40 p-3 text-sm">
            <p className="font-medium">Solved cold?</p>
            <p className="mt-0.5 text-muted-foreground">
              Under ~25 minutes, no hints. If yes, you can skip the related problems.
            </p>
            <div className="mt-2 flex gap-2">
              <Button size="sm" variant={solvedCold ? "default" : "outline"} onClick={() => setSolvedCold(topic.id, true)}>
                Yes, skip related
              </Button>
              <Button size="sm" variant={!solvedCold ? "default" : "outline"} onClick={() => setSolvedCold(topic.id, false)}>
                No, I will drill
              </Button>
            </div>
          </div>
        )}

        {showRelated && (
          <div className={drillsRequired ? "" : "opacity-80"}>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {drillsRequired ? "Related — check that you got it" : "Related (optional)"}
              </p>
              <p className="text-xs text-muted-foreground">
                {relatedDoneCount}/{related.length}
              </p>
            </div>
            <ul className="space-y-2">
              {related.map((r) => {
                const rid = relatedProgressId(topic.id, r.id);
                const done = isDone(rid);
                return (
                  <li key={r.id} className="flex items-start gap-3 rounded-lg border px-3 py-2">
                    <Checkbox
                      checked={done}
                      onCheckedChange={() => toggle(rid)}
                      aria-label={`Mark ${r.title} solved`}
                      className="mt-1"
                    />
                    <div className="min-w-0 flex-1">
                      <a
                        href={leetcodeUrl(r.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                      >
                        {r.title}
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </a>
                      <CompanyTags slug={r.slug} compact />
                      <p className="text-xs text-muted-foreground">{r.why}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CompanyTags({ slug, compact }: { slug: string; compact?: boolean }) {
  const companies = companiesForSlug(slug);
  if (!companies.length) return null;
  return (
    <div className={compact ? "mt-1 flex flex-wrap gap-1" : "flex flex-wrap gap-1"}>
      {companies.map((c) => (
        <Badge key={c} variant="secondary" className="font-normal">
          {c}
        </Badge>
      ))}
    </div>
  );
}

function LcBadge({ level }: { level: string }) {
  const label = level[0].toUpperCase() + level.slice(1);
  const cls =
    level === "easy"
      ? "border-0 bg-emerald-600/15 text-emerald-700 dark:text-emerald-400"
      : level === "medium"
        ? "border-0 bg-amber-500/15 text-amber-700 dark:text-amber-400"
        : "border-0 bg-red-600/15 text-red-700 dark:text-red-400";
  return <Badge className={cls}>{label}</Badge>;
}
