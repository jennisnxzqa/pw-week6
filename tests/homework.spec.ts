// Homework: your own tests, rewritten with TasksService (no raw request.get/post in this file).
// Rules: unique data, clean up what you create, token only from the environment, no `any`, no ternary.
// Needs: Labs 4, 5 and 6 finished. Write at least 5 tests, at least 2 of them negative.
// Run:  npm run test:homework
import { expect, test } from "@playwright/test";
import { onTasks } from "../src/api/tasks/TasksService";
import { getToken } from "../src/constants/api";

const token = getToken();

let createdIds: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of createdIds) {
    await onTasks.remove(request, id);
  }
  createdIds = [];
});

// Boundary cases for the title (1 to 200 characters). One test per row: use for...of.
// TODO: turn this table into tests with a for...of loop (see week 4).
const titleCases = [
  { name: "200 characters is accepted", length: 200, expectedStatus: 201 },
  { name: "201 characters is rejected", length: 201, expectedStatus: 422 },
  { name: "empty title is rejected", length: 0, expectedStatus: 422 },
];

test("TODO: your first service test", { tag: "@public" }, async ({ request }) => {
  const response = await onTasks.get(request, "abc");
  await onTasks.verifyError(response, 400, "invalid_parameter");
  expect(titleCases.length).toBe(3);
  expect(token === undefined || token.length > 0).toBe(true);
  expect(createdIds.length).toBe(0);
});
