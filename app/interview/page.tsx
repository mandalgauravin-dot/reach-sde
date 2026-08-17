"use client";

import { INTERVIEW_QUESTIONS } from "@/data/interview";
import { PageShell } from "@/components/PageShell";
import { InterviewQuestionCard } from "@/components/InterviewQuestionCard";
import { ResourceCard } from "@/components/ResourceCard";
import { getResource } from "@/data/resources";
import { Checkbox } from "@/components/ui/checkbox";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ProgressBar";

const GROUPS = [
  { key: "dsa" as const, title: "DSA interviews" },
  { key: "cs" as const, title: "CS fundamentals" },
  { key: "project" as const, title: "Project interview" },
  { key: "behavioral" as const, title: "Behavioral" },
];

export default function InterviewPage() {
  const { isDone, toggle, stats } = useProgress();
  const handbook = getResource("tech-interview-handbook");
  const behavioral = getResource("tih-behavioral");

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold tracking-tight">Interview preparation</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Same topics as the roadmap — now you have to say them out loud. Mark a question done when you can answer without notes.
      </p>
      <div className="mt-6">
        <ProgressBar value={stats.byPhase.interview.pct} label="Interview phase topics" />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {handbook && <ResourceCard resource={handbook} />}
        {behavioral && <ResourceCard resource={behavioral} />}
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-xl border p-4">
        <Checkbox checked={isDone("int-dsa")} onCheckedChange={() => toggle("int-dsa")} className="mt-1" />
        <div>
          <p className="font-medium">Track this phase</p>
          <p className="text-sm text-muted-foreground">
            Also mark the four interview topics (DSA / CS / Project / Behavioral) from the roadmap when you are ready.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {GROUPS.map((g) => (
          <section key={g.key}>
            <h2 className="mb-3 text-xl font-semibold">{g.title}</h2>
            <div className="space-y-3">
              {INTERVIEW_QUESTIONS.filter((q) => q.section === g.key).map((q) => (
                <InterviewQuestionCard key={q.id} question={q} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
