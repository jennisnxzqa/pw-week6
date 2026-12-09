// THE PILE (start of Lab 4). Everything lives in one file: constants, schemas, helpers, tests.
// It works. Do not edit it. Read it, then build the same tests from separate files in Lab 4.
// Run:  npm run test:pile
import { expect, test } from "@playwright/test";
import { z } from "zod";

const token = process.env.GOREST_TOKEN;
const headers = { Authorization: `Bearer ${token}` };

const TaskSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  status: z.enum(["todo", "in_progress", "done"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  due_on: z.string().nullable(),
  user_id: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

const TaskListSchema = z.object({
  data: z.array(TaskSchema),
  meta: z.object({
    has_more: z.boolean(),
    next_cursor: z.string().nullable(),
    total: z.number().nullable(),
  }),
});

const ErrorSchema = z.object({
  code: z.string(),
  detail: z.string(),
  status: z.number(),
  errors: z
    .array(z.object({ pointer: z.string(), code: z.string(), detail: z.string() }))
    .optional(),
});

function uniqueTitle(prefix: string): string {
  return `${prefix} ${Date.now()}`;
}

let createdIds: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of createdIds) {
    await request.delete(`tasks/${id}`, { headers });
  }
  createdIds = [];
});

test("List tasks matches TaskListSchema", { tag: "@public" }, async ({ request }) => {
  const response = await request.get("tasks?page[size]=2");
  expect(response.status()).toBe(200);
  const list = TaskListSchema.parse(await response.json());
  expect(list.data.length).toBeLessThanOrEqual(2);
});

test("Unknown task id gives 404", { tag: "@public" }, async ({ request }) => {
  const response = await request.get("tasks/00000000-0000-7000-8000-000000000000");
  expect(response.status()).toBe(404);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("not_found");
});

test("Create without a token is rejected", { tag: "@public" }, async ({ request }) => {
  const response = await request.post("tasks", { data: { title: uniqueTitle("No token") } });
  expect(response.status()).toBe(401);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("unauthorized");
});

test("Create with only a title uses the defaults", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await request.post("tasks", {
    headers,
    data: { title: uniqueTitle("Defaults") },
  });
  expect(response.status()).toBe(201);
  const task = TaskSchema.parse(await response.json());
  createdIds.push(task.id);
  expect(task.status).toBe("todo");
  expect(task.priority).toBe("medium");
});

test("Create, read, delete, then it is gone", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const title = uniqueTitle("Chain");

  const createResponse = await request.post("tasks", { headers, data: { title } });
  expect(createResponse.status()).toBe(201);
  const created = TaskSchema.parse(await createResponse.json());

  const getResponse = await request.get(`tasks/${created.id}`);
  expect(getResponse.status()).toBe(200);
  const fetched = TaskSchema.parse(await getResponse.json());
  expect(fetched.title).toBe(title);

  const deleteResponse = await request.delete(`tasks/${created.id}`, { headers });
  expect(deleteResponse.status()).toBe(204);

  const afterResponse = await request.get(`tasks/${created.id}`);
  expect(afterResponse.status()).toBe(404);
});

test("Invalid priority is rejected", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await request.post("tasks", {
    headers,
    data: { title: uniqueTitle("Priority"), priority: "critical" },
  });
  expect(response.status()).toBe(422);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("validation_failed");
  expect(error.errors?.[0].pointer).toBe("/priority");
});
