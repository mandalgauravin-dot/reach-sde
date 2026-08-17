import { ALL_TOPICS, PHASES, SECTIONS } from "@/data/roadmap";
import { RESOURCES } from "@/data/resources";
import { PROJECTS } from "@/data/projects";
import { INTERVIEW_QUESTIONS } from "@/data/interview";

export type SearchHit = {
  kind: "topic" | "resource" | "project" | "question";
  id: string;
  title: string;
  subtitle: string;
  href: string;
};

export function searchIndex(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];

  for (const t of ALL_TOPICS) {
    const phase = PHASES.find((p) => p.id === t.phaseId);
    const section = SECTIONS.find((s) => s.id === t.sectionId);
            const blob = [t.title, t.description, t.takeaway, ...(t.relatedProblems?.map((r) => r.title) ?? []), ...(t.tags ?? []), phase?.title, section?.title]
      .join(" ")
      .toLowerCase();
    if (blob.includes(q)) {
      hits.push({
        kind: "topic",
        id: t.id,
        title: t.title,
        subtitle: `${phase?.shortTitle ?? ""} · ${section?.title ?? ""}`,
        href: `${phase?.href ?? "/roadmap"}#${t.id}`,
      });
    }
  }

  for (const r of RESOURCES) {
    const blob = [r.title, r.provider, r.description, r.type].join(" ").toLowerCase();
    if (blob.includes(q)) {
      hits.push({
        kind: "resource",
        id: r.id,
        title: r.title,
        subtitle: `${r.provider} · ${r.type}`,
        href: r.url,
      });
    }
  }

  for (const p of PROJECTS) {
    const blob = [p.title, p.whatToBuild, ...p.skills, ...p.stack].join(" ").toLowerCase();
    if (blob.includes(q)) {
      hits.push({
        kind: "project",
        id: p.id,
        title: p.title,
        subtitle: `Projects · ${p.level}`,
        href: `/projects#${p.id}`,
      });
    }
  }

  for (const iq of INTERVIEW_QUESTIONS) {
    if (iq.question.toLowerCase().includes(q) || iq.category.toLowerCase().includes(q)) {
      hits.push({
        kind: "question",
        id: iq.id,
        title: iq.question,
        subtitle: `Interview · ${iq.category}`,
        href: `/interview#${iq.id}`,
      });
    }
  }

  return hits.slice(0, 20);
}
