import type { TaskPayload } from "../types/api.types";

// Lab 4, step 3: helpers. Small functions that many tests reuse.

// A title nobody else is using (prefix + Date.now()).
export function uniqueTitle(prefix: string): string {
  throw new Error("TODO Lab 4: return prefix + a space + Date.now()");
}

// A payload with a unique title. `overrides` replaces fields (for example { priority: "high" }).
export function buildTaskPayload(overrides: Partial<TaskPayload> = {}): TaskPayload {
  throw new Error("TODO Lab 4: return { title: uniqueTitle(...), ...overrides }");
}
