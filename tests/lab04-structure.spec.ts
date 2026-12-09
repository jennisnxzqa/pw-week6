// Lab 4: the same six tests as lab04-pile.spec.ts, but this file only holds test logic.
// Constants, schemas and helpers come from src/. Fill in src/ until this file passes.
// Run:  npm run test:lab4
import { expect, test } from "@playwright/test";
import { TASKS_PATH, authHeaders, getToken } from "../src/constants/api";
import { uniqueTitle } from "../src/helpers/task.helper";
import { ErrorSchema, TaskListSchema, TaskSchema } from "../src/schemas/task.schema";

const token = getToken();

let createdIds: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of createdIds) {
    await request.delete(`${TASKS_PATH}/${id}`, { headers: authHeaders() });
  }
  createdIds = [];
});

test("List tasks matches TaskListSchema", { tag: "@public" }, async ({ request }) => {
  const response = await request.get(`${TASKS_PATH}?page[size]=2`);
  expect(response.status()).toBe(200);
  const list = TaskListSchema.parse(await response.json());
  expect(list.data.length).toBeLessThanOrEqual(2);
});

test("Unknown task id gives 404", { tag: "@public" }, async ({ request }) => {
  const response = await request.get(`${TASKS_PATH}/00000000-0000-7000-8000-000000000000`);
  expect(response.status()).toBe(404);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("not_found");
});

test("Create without a token is rejected", { tag: "@public" }, async ({ request }) => {
  const response = await request.post(TASKS_PATH, { data: { title: uniqueTitle("No token") } });
  expect(response.status()).toBe(401);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("unauthorized");
});

test("Create with only a title uses the defaults", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await request.post(TASKS_PATH, {
    headers: authHeaders(),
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

  const createResponse = await request.post(TASKS_PATH, { headers: authHeaders(), data: { title } });
  expect(createResponse.status()).toBe(201);
  const created = TaskSchema.parse(await createResponse.json());

  const getResponse = await request.get(`${TASKS_PATH}/${created.id}`);
  expect(getResponse.status()).toBe(200);
  const fetched = TaskSchema.parse(await getResponse.json());
  expect(fetched.title).toBe(title);

  const deleteResponse = await request.delete(`${TASKS_PATH}/${created.id}`, {
    headers: authHeaders(),
  });
  expect(deleteResponse.status()).toBe(204);

  const afterResponse = await request.get(`${TASKS_PATH}/${created.id}`);
  expect(afterResponse.status()).toBe(404);
});

test("Invalid priority is rejected", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await request.post(TASKS_PATH, {
    headers: authHeaders(),
    data: { title: uniqueTitle("Priority"), priority: "critical" },
  });
  expect(response.status()).toBe(422);
  const error = ErrorSchema.parse(await response.json());
  expect(error.code).toBe("validation_failed");
  expect(error.errors?.[0].pointer).toBe("/priority");
});
