"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchIndex } from "@/lib/search";
import Link from "next/link";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const hits = useMemo(() => searchIndex(q), [q]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 text-muted-foreground">
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="p-0">
        <DialogTitle className="sr-only">Search roadmap</DialogTitle>
        <div className="border-b p-3">
          <Input
            autoFocus
            placeholder="deadlock, sliding window, parking lot…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {q.length >= 2 && hits.length === 0 && (
            <p className="p-3 text-sm text-muted-foreground">No matches.</p>
          )}
          {hits.map((h) =>
            h.href.startsWith("http") ? (
              <a
                key={`${h.kind}-${h.id}`}
                href={h.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 hover:bg-accent"
              >
                <p className="text-sm font-medium">{h.title}</p>
                <p className="text-xs text-muted-foreground">{h.subtitle}</p>
              </a>
            ) : (
              <Link
                key={`${h.kind}-${h.id}`}
                href={h.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 hover:bg-accent"
              >
                <p className="text-sm font-medium">{h.title}</p>
                <p className="text-xs text-muted-foreground">{h.subtitle}</p>
              </Link>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
