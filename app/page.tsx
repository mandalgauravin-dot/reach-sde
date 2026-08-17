"use client";

import Link from "next/link";
import { PHASES, TOTAL_TOPICS, ESTIMATED_MONTHS } from "@/data/roadmap";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ProgressRing";
import { useProgress } from "@/lib/progress";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const { stats } = useProgress();

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:pt-24">
        <p className="text-sm font-medium text-muted-foreground">For college students targeting SDE-1 / internships</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Software Engineer Placement Roadmap
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          A blueprint of what to study for fresher SDE placements — DSA, CS fundamentals, projects, LLD, HLD and interviews. Not a textbook.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/roadmap">
              Start Roadmap <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/roadmap">View Curriculum</Link>
          </Button>
        </div>

        <div className="mt-8 max-w-2xl rounded-xl border bg-muted/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Stuck on a topic?</span> Paste the title and the short definition into ChatGPT, Claude, or Gemini and ask for one example in plain language. This site tells you <span className="text-foreground">what</span> to cover. An LLM can help you <span className="text-foreground">understand</span> it. Then come back and solve the problem yourself — that part does not get outsourced.
          </p>
        </div>

        <div className="mt-14 overflow-x-auto">
          <ol className="flex min-w-max items-center gap-2 text-sm">
            {PHASES.map((p, i) => (
              <li key={p.id} className="flex items-center gap-2">
                <Link href={p.href} className="rounded-full border px-3 py-1 hover:bg-accent">
                  {p.shortTitle}
                </Link>
                {i < PHASES.length - 1 && <span className="text-muted-foreground">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-4">
            <ProgressRing value={stats.pct} />
            <div>
              <p className="text-sm text-muted-foreground">Overall progress</p>
              <p className="text-xl font-semibold">{stats.done} / {stats.total} topics</p>
            </div>
          </div>
          <Stat label="Total topics" value={String(TOTAL_TOPICS)} />
          <Stat label="Estimated prep" value={ESTIMATED_MONTHS} />
          <Stat label="Completed" value={String(stats.done)} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Tell me exactly what to learn</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Each topic is a short definition plus the best existing links. We do not rewrite textbooks — if you need a longer explanation, prompt an LLM with the topic, then return here.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHASES.map((p) => (
            <Link key={p.id} href={p.href} className="rounded-xl border p-5 hover:bg-accent/40">
              <p className="text-xs text-muted-foreground">Phase {p.number} · {p.estimatedWeeks}</p>
              <p className="mt-1 font-semibold">{p.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="text-2xl font-semibold tracking-tight">You don&apos;t need to know everything.</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">You need to know the right things deeply.</p>
          <p className="mt-6 text-muted-foreground">
            Follow the roadmap. Build real projects. Practice consistently. Get interview-ready.
          </p>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
