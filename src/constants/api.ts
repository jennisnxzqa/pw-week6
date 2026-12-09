// Lab 4, step 1: constants. Values that do not change while the tests run.
// Move them here from tests/lab04-pile.spec.ts (the pile). Keep the names the tests import.

export const TASKS_PATH = "tasks"; // given

// Read the token when called (not at import time), so a missing token does not crash.
// (given: the specs call it when the file loads, so it must not throw)
export function getToken(): string | undefined {
  return process.env.GOREST_TOKEN;
}

// Example result: { Authorization: "Bearer <token>" }
export function authHeaders(): Record<string, string> {
  throw new Error("TODO Lab 4: build the Authorization header from getToken()");
}
