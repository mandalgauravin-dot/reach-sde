import type { Priority, Difficulty } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === "must") return <Badge className="bg-red-600/15 text-red-700 dark:text-red-400 border-0">Must know</Badge>;
  if (priority === "important") return <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-400 border-0">Important</Badge>;
  return <Badge variant="secondary">Good to know</Badge>;
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const label = difficulty[0].toUpperCase() + difficulty.slice(1);
  return <Badge variant="outline">{label}</Badge>;
}
