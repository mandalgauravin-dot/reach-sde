"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ALL_TOPICS, PHASES } from "@/data/roadmap";
import type { DsaPath, PhaseId, Topic } from "@/lib/types";
import { isDsaCoreComplete } from "@/lib/dsa";

const KEY = "reach-sde-progress-v1";

type Store = {
  completed: string[];
  dsaPath: DsaPath;
  dsaCold: string[];
};

function empty(): Store {
  return { completed: [], dsaPath: "learn", dsaCold: [] };
}

function normalize(raw: unknown): Store {
  const base = empty();
  if (!raw || typeof raw !== "object") return base;
  const o = raw as Partial<Store>;
  return {
    completed: Array.isArray(o.completed) ? o.completed.filter((x) => typeof x === "string") : [],
    dsaPath: o.dsaPath === "refresh" || o.dsaPath === "recall" || o.dsaPath === "learn" ? o.dsaPath : "learn",
    dsaCold: Array.isArray(o.dsaCold) ? o.dsaCold.filter((x) => typeof x === "string") : [],
  };
}

function read(): Store {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return normalize(JSON.parse(raw));
  } catch {
    return empty();
  }
}

let memory = empty();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function getSnapshot(): Store {
  return memory;
}

function getServerSnapshot(): Store {
  return empty();
}

if (typeof window !== "undefined") {
  memory = read();
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      memory = read();
      emit();
    }
  });
}

function write(next: Store) {
  memory = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  emit();
}

function patch(partial: Partial<Store>) {
  write({ ...read(), ...partial });
}

export function useProgress() {
  const store = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const completed = useMemo(() => new Set(store.completed), [store.completed]);
  const dsaCold = useMemo(() => new Set(store.dsaCold), [store.dsaCold]);
  const dsaPath = store.dsaPath;

  const toggle = useCallback((id: string) => {
    const cur = read();
    const next = new Set(cur.completed);
    const cold = new Set(cur.dsaCold);
    if (next.has(id)) {
      next.delete(id);
      cold.delete(id);
    } else {
      next.add(id);
    }
    write({ ...cur, completed: Array.from(next), dsaCold: Array.from(cold) });
  }, []);

  const isDone = useCallback((id: string) => completed.has(id), [completed]);

  const setDsaPath = useCallback((path: DsaPath) => {
    patch({ dsaPath: path });
  }, []);

  const setSolvedCold = useCallback((coreId: string, cold: boolean) => {
    const cur = read();
    const next = new Set(cur.dsaCold);
    if (cold) next.add(coreId);
    else next.delete(coreId);
    write({ ...cur, dsaCold: Array.from(next) });
  }, []);

  const isComplete = useCallback(
    (topic: Topic) => isDsaCoreComplete(topic, dsaPath, completed, dsaCold),
    [dsaPath, completed, dsaCold]
  );

  const stats = useMemo(() => {
    const byPhase = Object.fromEntries(
      PHASES.map((p) => {
        const topics = ALL_TOPICS.filter((t) => t.phaseId === p.id);
        const done = topics.filter((t) => isDsaCoreComplete(t, dsaPath, completed, dsaCold)).length;
        return [p.id, { total: topics.length, done, pct: topics.length ? Math.round((done / topics.length) * 100) : 0 }];
      })
    ) as Record<PhaseId, { total: number; done: number; pct: number }>;

    const total = ALL_TOPICS.length;
    const done = ALL_TOPICS.filter((t) => isDsaCoreComplete(t, dsaPath, completed, dsaCold)).length;
    return {
      total,
      done,
      pct: total ? Math.round((done / total) * 100) : 0,
      byPhase,
    };
  }, [completed, dsaCold, dsaPath]);

  return {
    completed,
    toggle,
    isDone,
    isComplete,
    stats,
    dsaPath,
    dsaCold,
    setDsaPath,
    setSolvedCold,
  };
}
