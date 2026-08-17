"use client";

import type { Difficulty } from "@/lib/types";
import { Button } from "@/components/ui/button";

export type Filters = {
  difficulty: Difficulty | "all";
  freeOnly: boolean;
  status: "all" | "done" | "todo";
};

export function FilterBar({
  value,
  onChange,
}: {
  value: Filters;
  onChange: (v: Filters) => void;
}) {
  const pill = (active: boolean): "default" | "outline" => (active ? "default" : "outline");
  return (
    <div className="flex flex-wrap gap-2">
      {(["all", "beginner", "intermediate", "advanced"] as const).map((d) => (
        <Button key={d} size="sm" variant={pill(value.difficulty === d)} onClick={() => onChange({ ...value, difficulty: d })}>
          {d === "all" ? "All levels" : d[0].toUpperCase() + d.slice(1)}
        </Button>
      ))}
      <Button size="sm" variant={pill(value.freeOnly)} onClick={() => onChange({ ...value, freeOnly: !value.freeOnly })}>
        Free resources
      </Button>
      <Button size="sm" variant={pill(value.status === "done")} onClick={() => onChange({ ...value, status: value.status === "done" ? "all" : "done" })}>
        Completed
      </Button>
      <Button size="sm" variant={pill(value.status === "todo")} onClick={() => onChange({ ...value, status: value.status === "todo" ? "all" : "todo" })}>
        Not completed
      </Button>
    </div>
  );
}
