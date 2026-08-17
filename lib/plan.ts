import { ALL_TOPICS, PHASES } from "@/data/roadmap";
import type { Difficulty, PhaseId } from "@/lib/types";

export type PlanInput = {
  level: Difficulty;
  hoursPerDay: number;
  targetDate: string; // ISO date
};

export type PlanDay = {
  week: number;
  focus: string;
  blocks: { minutes: number; label: string; phaseId: PhaseId }[];
};

export type GeneratedPlan = {
  daysUntil: number;
  weeks: number;
  hoursPerDay: number;
  dailyBlocks: { minutes: number; label: string; phaseId: PhaseId }[];
  weeklyFocus: { week: number; phaseId: PhaseId; topics: string[] }[];
  note: string;
};

function splitDay(hours: number): { minutes: number; label: string; phaseId: PhaseId }[] {
  const mins = Math.max(60, Math.round(hours * 60));
  if (mins <= 75) {
    return [
      { minutes: Math.round(mins * 0.7), label: "DSA", phaseId: "dsa" },
      { minutes: Math.round(mins * 0.3), label: "CS fundamentals", phaseId: "cs" },
    ];
  }
  if (mins <= 150) {
    return [
      { minutes: 60, label: "DSA", phaseId: "dsa" },
      { minutes: 30, label: "CS fundamentals", phaseId: "cs" },
      { minutes: mins - 90, label: "Project", phaseId: "projects" },
    ];
  }
  return [
    { minutes: 75, label: "DSA", phaseId: "dsa" },
    { minutes: 30, label: "CS fundamentals", phaseId: "cs" },
    { minutes: 30, label: "Project", phaseId: "projects" },
    { minutes: mins - 135, label: "LLD / HLD", phaseId: "lld" },
  ];
}

export function generatePlan(input: PlanInput): GeneratedPlan {
  const target = new Date(input.targetDate);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const daysUntil = Math.max(14, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
  const weeks = Math.max(2, Math.ceil(daysUntil / 7));

  const order: PhaseId[] =
    input.level === "beginner"
      ? ["dsa", "cs", "projects", "interview", "lld", "hld"]
      : input.level === "intermediate"
        ? ["dsa", "cs", "projects", "lld", "interview", "hld"]
        : ["dsa", "lld", "hld", "projects", "interview", "cs"];

  const remaining = new Map<PhaseId, string[]>();
  for (const p of PHASES) {
    remaining.set(
      p.id,
      ALL_TOPICS.filter((t) => t.phaseId === p.id).map((t) => t.title)
    );
  }

  const weeklyFocus: GeneratedPlan["weeklyFocus"] = [];
  for (let w = 1; w <= weeks; w++) {
    const phaseId = order[(w - 1) % order.length];
    const pool = remaining.get(phaseId) ?? [];
    const take = pool.splice(0, 4);
    remaining.set(phaseId, pool);
    if (take.length === 0) {
      const fallback = order.find((id) => (remaining.get(id) ?? []).length > 0) ?? phaseId;
      const more = (remaining.get(fallback) ?? []).splice(0, 4);
      remaining.set(fallback, remaining.get(fallback) ?? []);
      weeklyFocus.push({ week: w, phaseId: fallback, topics: more.length ? more : ["Review + mock interviews"] });
    } else {
      weeklyFocus.push({ week: w, phaseId, topics: take });
    }
  }

  const note =
    input.level === "beginner"
      ? "Protect DSA time. Skip advanced HLD until you can solve Easy/Medium cores without panic."
      : input.level === "intermediate"
        ? "Keep DSA daily. Use remaining time to finish two real projects and start LLD."
        : "Maintain DSA. Spend extra hours on LLD, HLD, and speaking about your projects.";

  return {
    daysUntil,
    weeks,
    hoursPerDay: input.hoursPerDay,
    dailyBlocks: splitDay(input.hoursPerDay),
    weeklyFocus,
    note,
  };
}
