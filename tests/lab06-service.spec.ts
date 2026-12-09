// Lab 6: the spec only says WHAT happens. TasksService knows HOW (url, headers, schema).
// Notice: no URL, no headers, no schema import, no request.get/post in this file.
// Fill in src/api/tasks/TasksService.ts until this file passes. Then open the HTML report: npm run report
// Run:  npm run test:lab6
import { expect, test } from "@playwright/test";
import { getToken } from "../src/constants/api";
import { onTasks } from "../src/api/tasks/TasksService";

const token = getToken();

let createdIds: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of createdIds) {
    await onTasks.remove(request, id);
  }
  createdIds = [];
});

test("List tasks", { tag: "@public" }, async ({ request }) => {
  const response = await onTasks.list(request, 2);
  await onTasks.verifyList(response, 2);
});

test("Unknown task id gives 404", { tag: "@public" }, async ({ request }) => {
  const response = await onTasks.get(request, "00000000-0000-7000-8000-000000000000");
  await onTasks.verifyError(response, 404, "not_found");
});

test("Create without a token is rejected", { tag: "@public" }, async ({ request }) => {
  const response = await onTasks.createWithoutToken(request, onTasks.buildPayload());
  await onTasks.verifyError(response, 401, "unauthorized");
});

test("Create with only a title uses the defaults", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await onTasks.create(request, onTasks.buildPayload());
  const task = await onTasks.verifyCreated(response);
  createdIds.push(task.id);
  expect(task.status).toBe("todo");
  expect(task.priority).toBe("medium");
});

test("Create, read, delete, then it is gone", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const payload = onTasks.buildPayload();

  const created = await onTasks.verifyCreated(await onTasks.create(request, payload));
  const fetched = await onTasks.verifyTask(await onTasks.get(request, created.id));
  expect(fetched.title).toBe(payload.title);

  await onTasks.verifyDeleted(await onTasks.remove(request, created.id));
  await onTasks.verifyError(await onTasks.get(request, created.id), 404, "not_found");
});

test("Invalid priority is rejected", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const payload = onTasks.buildPayload({ priority: "critical" });
  const response = await onTasks.create(request, payload);
  await onTasks.verifyError(response, 422, "validation_failed");
});
