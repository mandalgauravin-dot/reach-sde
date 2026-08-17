import type { DsaPath, Topic } from "@/lib/types";

export function leetcodeUrl(slug: string) {
  return `https://leetcode.com/problems/${slug}/`;
}

export function relatedProgressId(coreId: string, relatedId: string) {
  return `${coreId}__rel__${relatedId}`;
}

export function isDsaProblem(topic: Topic) {
  return Boolean(topic.leetcodeSlug);
}

export function relatedRequired(path: DsaPath, coreDone: boolean, solvedCold: boolean) {
  if (!coreDone) return path === "learn";
  if (path === "recall") return false;
  if (path === "learn") return true;
  return !solvedCold;
}

export function isDsaCoreComplete(
  topic: Topic,
  path: DsaPath,
  completed: Set<string>,
  cold: Set<string>
) {
  if (!topic.relatedProblems?.length) return completed.has(topic.id);
  if (!completed.has(topic.id)) return false;
  if (path === "recall") return true;
  if (path === "refresh" && cold.has(topic.id)) return true;
  return topic.relatedProblems.every((r) => completed.has(relatedProgressId(topic.id, r.id)));
}

export const DSA_PATHS: { id: DsaPath; title: string; blurb: string }[] = [
  {
    id: "learn",
    title: "Learn",
    blurb: "New to DSA. Solve the core and both related problems.",
  },
  {
    id: "refresh",
    title: "Refresh",
    blurb: "You have done this before. Related problems only if the core was not cold.",
  },
  {
    id: "recall",
    title: "Recall",
    blurb: "Core list only. Skip related if you can still solve the pattern.",
  },
];
