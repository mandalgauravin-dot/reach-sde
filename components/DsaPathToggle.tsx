"use client";

import { DSA_PATHS } from "@/lib/dsa";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export function DsaPathToggle() {
  const { dsaPath, setDsaPath } = useProgress();
  const current = DSA_PATHS.find((p) => p.id === dsaPath)!;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {DSA_PATHS.map((p) => (
          <Button
            key={p.id}
            size="sm"
            variant={dsaPath === p.id ? "default" : "outline"}
            onClick={() => setDsaPath(p.id)}
          >
            {p.title}
          </Button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{current.blurb}</p>
    </div>
  );
}
