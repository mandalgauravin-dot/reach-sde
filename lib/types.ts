export type ResourceType =
  | "course"
  | "article"
  | "video"
  | "practice"
  | "documentation"
  | "github"
  | "book";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Priority = "must" | "important" | "good";

export type DsaPath = "learn" | "refresh" | "recall";

export type LcDifficulty = "easy" | "medium" | "hard";

export type DsaRelatedProblem = {
  id: string;
  title: string;
  slug: string;
  why: string;
};

export type PhaseId = "dsa" | "cs" | "projects" | "lld" | "hld" | "interview";

export type Resource = {
  id: string;
  title: string;
  provider: string;
  url: string;
  type: ResourceType;
  free: boolean;
  recommended?: boolean;
  difficulty?: Difficulty;
  description?: string;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
  phaseId: PhaseId;
  sectionId: string;
  priority: Priority;
  difficulty: Difficulty;
  resourceIds: string[];
  learnIds?: string[];
  practiceIds?: string[];
  interviewIds?: string[];
  problemCount?: number;
  estimatedHours?: number;
  tags?: string[];
  /** 2–4 sentences: what it is, the distinction interviewers want */
  definition?: string;
  /** Extra fields for LLD / HLD / projects */
  extra?: Record<string, string | string[]>;
  /** DSA core problem — LeetCode slug (https://leetcode.com/problems/{slug}/) */
  leetcodeSlug?: string;
  lcDifficulty?: LcDifficulty;
  takeaway?: string;
  relatedProblems?: DsaRelatedProblem[];
};

export type Section = {
  id: string;
  phaseId: PhaseId;
  title: string;
  description: string;
  topicIds: string[];
};

export type Phase = {
  id: PhaseId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  priority: Priority;
  href: string;
  estimatedWeeks: string;
};

export type Project = {
  id: string;
  title: string;
  level: Difficulty;
  whatToBuild: string;
  skills: string[];
  stack: string[];
  resourceIds: string[];
  priority: Priority;
};

export type InterviewQuestion = {
  id: string;
  section: "dsa" | "cs" | "project" | "behavioral";
  category: string;
  question: string;
  resourceIds?: string[];
};
