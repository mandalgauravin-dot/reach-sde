"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generatePlan, type PlanInput } from "@/lib/plan";
import { PHASES } from "@/data/roadmap";
import type { Difficulty } from "@/lib/types";
import Link from "next/link";

export default function PlanPage() {
  const [level, setLevel] = useState<Difficulty>("beginner");
  const [hours, setHours] = useState(2);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 4);
    return d.toISOString().slice(0, 10);
  });
  const [submitted, setSubmitted] = useState<PlanInput | null>(null);

  const plan = useMemo(() => (submitted ? generatePlan(submitted) : null), [submitted]);

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold tracking-tight">Generate my plan</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Deterministic schedule from the existing roadmap. No AI. Adjust later as you go.
      </p>

      <form
        className="mt-8 max-w-md space-y-4 rounded-xl border p-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted({ level, hoursPerDay: hours, targetDate: date });
        }}
      >
        <div>
          <Label htmlFor="level">Current level</Label>
          <select
            id="level"
            className="mt-1.5 flex h-10 w-full rounded-md border bg-background px-3 text-sm"
            value={level}
            onChange={(e) => setLevel(e.target.value as Difficulty)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
          <Label htmlFor="hours">Hours per day</Label>
          <Input
            id="hours"
            type="number"
            min={1}
            max={8}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="date">Target placement date</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5" />
        </div>
        <Button type="submit" className="w-full">
          Build schedule
        </Button>
      </form>

      {plan && (
        <div className="mt-10 space-y-6">
          <p className="text-sm text-muted-foreground">
            {plan.weeks} weeks · {plan.daysUntil} days · {plan.hoursPerDay}h / day. {plan.note}
          </p>
          <div>
            <h2 className="font-semibold">Daily split</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {plan.dailyBlocks.map((b) => (
                <li key={b.label}>
                  {b.minutes} min {b.label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Weekly focus</h2>
            <ol className="mt-3 space-y-3">
              {plan.weeklyFocus.map((w) => {
                const phase = PHASES.find((p) => p.id === w.phaseId);
                return (
                  <li key={w.week} className="rounded-lg border p-3 text-sm">
                    <p className="font-medium">
                      Week {w.week} · {phase?.title}
                    </p>
                    <p className="mt-1 text-muted-foreground">{w.topics.join(" · ")}</p>
                    {phase && (
                      <Link href={phase.href} className="mt-2 inline-block text-xs hover:underline">
                        Open {phase.shortTitle} →
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </PageShell>
  );
}
