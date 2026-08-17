import type { Phase, Section, Topic } from "@/lib/types";
import { DSA_PATTERN_META, DSA_TOPICS } from "./dsa";
import { CS_TOPICS } from "./cs";
import { LLD_TOPICS } from "./lld";
import { HLD_TOPICS } from "./hld";
import { PROJECTS } from "./projects";

export const PHASES: Phase[] = [
  {
    id: "dsa",
    number: 1,
    title: "Programming & DSA",
    shortTitle: "DSA",
    description: "One problem list. Learn with related drills, refresh if it was not cold, or recall cores only.",
    priority: "must",
    href: "/dsa",
    estimatedWeeks: "8–12 weeks",
  },
  {
    id: "cs",
    number: 2,
    title: "CS Fundamentals",
    shortTitle: "CS",
    description: "OS, DBMS + SQL, Networks, OOP — enough to clear theory rounds.",
    priority: "must",
    href: "/cs",
    estimatedWeeks: "4–6 weeks",
  },
  {
    id: "projects",
    number: 3,
    title: "Development & Projects",
    shortTitle: "Projects",
    description: "Two strong projects beat six CRUD clones.",
    priority: "must",
    href: "/projects",
    estimatedWeeks: "4–8 weeks",
  },
  {
    id: "lld",
    number: 4,
    title: "Low Level Design",
    shortTitle: "LLD",
    description: "Class design and patterns. Practice before you read solutions.",
    priority: "important",
    href: "/lld",
    estimatedWeeks: "3–4 weeks",
  },
  {
    id: "hld",
    number: 5,
    title: "High Level Design",
    shortTitle: "HLD",
    description: "Fresher-level system design. Concepts first, then five classic systems.",
    priority: "good",
    href: "/hld",
    estimatedWeeks: "2–3 weeks",
  },
  {
    id: "interview",
    number: 6,
    title: "Interview Preparation",
    shortTitle: "Interviews",
    description: "DSA, CS, project deep-dives, and behavioral stories.",
    priority: "must",
    href: "/interview",
    estimatedWeeks: "ongoing",
  },
];

const PROJECT_TOPICS: Topic[] = PROJECTS.map((p) => ({
  id: p.id,
  title: p.title,
  description: p.whatToBuild,
  phaseId: "projects" as const,
  sectionId: `projects-${p.level}`,
  priority: p.priority,
  difficulty: p.level,
  resourceIds: p.resourceIds,
  tags: p.skills.map((s) => s.toLowerCase()),
}));

const INTERVIEW_TOPICS: Topic[] = [
  {
    id: "int-dsa",
    title: "DSA interview patterns",
    description: "Arrays, trees, graphs, DP, binary search, sliding window — spoken out loud.",
    phaseId: "interview",
    sectionId: "interview-prep",
    priority: "must",
    difficulty: "intermediate",
    resourceIds: ["tih-coding", "leetcode"],
    tags: ["interview", "dsa"],
  },
  {
    id: "int-cs",
    title: "CS fundamentals interview",
    description: "OS, DBMS, CN, OOP questions you should answer in 60–90 seconds.",
    phaseId: "interview",
    sectionId: "interview-prep",
    priority: "must",
    difficulty: "intermediate",
    resourceIds: ["gfg-os", "gfg-dbms", "gfg-cn", "gfg-oops"],
    tags: ["interview", "os", "dbms"],
  },
  {
    id: "int-project",
    title: "Project interview",
    description: "Defend architecture, database, and 10x traffic without freezing.",
    phaseId: "interview",
    sectionId: "interview-prep",
    priority: "must",
    difficulty: "intermediate",
    resourceIds: ["system-design-primer"],
    tags: ["interview", "projects"],
  },
  {
    id: "int-behavioral",
    title: "Behavioral interview",
    description: "STAR stories: yourself, conflict, failure, leadership, proud project.",
    phaseId: "interview",
    sectionId: "interview-prep",
    priority: "must",
    difficulty: "beginner",
    resourceIds: ["tih-behavioral", "tech-interview-handbook"],
    tags: ["interview", "behavioral"],
  },
];

export const ALL_TOPICS: Topic[] = [
  ...DSA_TOPICS,
  ...CS_TOPICS,
  ...PROJECT_TOPICS,
  ...LLD_TOPICS,
  ...HLD_TOPICS,
  ...INTERVIEW_TOPICS,
];

export const SECTIONS: Section[] = [
  ...DSA_PATTERN_META.map((s) => ({
    id: s.id,
    phaseId: "dsa" as const,
    title: s.title,
    description: s.description,
    topicIds: DSA_TOPICS.filter((t) => t.sectionId === s.id).map((t) => t.id),
  })),
  {
    id: "os",
    phaseId: "cs",
    title: "Operating Systems",
    description: "Important, not infinite. Interview depth, not a kernel course.",
    topicIds: CS_TOPICS.filter((t) => t.sectionId === "os").map((t) => t.id),
  },
  {
    id: "dbms",
    phaseId: "cs",
    title: "DBMS",
    description: "Must know for almost every product + service company.",
    topicIds: CS_TOPICS.filter((t) => t.sectionId === "dbms").map((t) => t.id),
  },
  {
    id: "sql",
    phaseId: "cs",
    title: "SQL",
    description: "SQLBolt first, then LeetCode SQL. Hands on the keyboard.",
    topicIds: CS_TOPICS.filter((t) => t.sectionId === "sql").map((t) => t.id),
  },
  {
    id: "cn",
    phaseId: "cs",
    title: "Computer Networks",
    description: "HTTP/DNS/TCP will show up. Skip protocol trivia that never gets asked.",
    topicIds: CS_TOPICS.filter((t) => t.sectionId === "cn").map((t) => t.id),
  },
  {
    id: "oop",
    phaseId: "cs",
    title: "OOP",
    description: "Must know. This is also the on-ramp to LLD.",
    topicIds: CS_TOPICS.filter((t) => t.sectionId === "oop").map((t) => t.id),
  },
  {
    id: "projects-beginner",
    phaseId: "projects",
    title: "Beginner projects",
    description: "Learn HTTP, auth, and a database. Ship something that runs.",
    topicIds: PROJECTS.filter((p) => p.level === "beginner").map((p) => p.id),
  },
  {
    id: "projects-intermediate",
    phaseId: "projects",
    title: "Intermediate projects",
    description: "Pick 1–2. Depth beats a long GitHub wallpaper.",
    topicIds: PROJECTS.filter((p) => p.level === "intermediate").map((p) => p.id),
  },
  {
    id: "projects-advanced",
    phaseId: "projects",
    title: "Advanced projects",
    description: "Only after you have two solid intermediate systems and can explain them.",
    topicIds: PROJECTS.filter((p) => p.level === "advanced").map((p) => p.id),
  },
  {
    id: "lld-problems",
    phaseId: "lld",
    title: "LLD problems",
    description: "10–12 quality problems. Draw classes before you open a solution.",
    topicIds: LLD_TOPICS.map((t) => t.id),
  },
  {
    id: "hld-concepts",
    phaseId: "hld",
    title: "HLD concepts",
    description: "Vocabulary for fresher system-design rounds.",
    topicIds: HLD_TOPICS.filter((t) => t.sectionId === "hld-concepts").map((t) => t.id),
  },
  {
    id: "hld-systems",
    phaseId: "hld",
    title: "Practice systems",
    description: "Five systems. Requirements → components → data flow → scaling.",
    topicIds: HLD_TOPICS.filter((t) => t.sectionId === "hld-systems").map((t) => t.id),
  },
  {
    id: "interview-prep",
    phaseId: "interview",
    title: "Interview prep",
    description: "Reuse the roadmap. This phase is about speaking, not new content.",
    topicIds: INTERVIEW_TOPICS.map((t) => t.id),
  },
];

export const TOPIC_BY_ID = new Map(ALL_TOPICS.map((t) => [t.id, t]));

export function topicsForPhase(phaseId: Phase["id"]) {
  return ALL_TOPICS.filter((t) => t.phaseId === phaseId);
}

export function sectionsForPhase(phaseId: Phase["id"]) {
  return SECTIONS.filter((s) => s.phaseId === phaseId);
}

export const TOTAL_TOPICS = ALL_TOPICS.length;
export const ESTIMATED_MONTHS = "4–6 months";
