// Lab 5: use callGet / callPost / callDelete. Every response has the same shape (APIResponse).
// Fill in src/types/api.types.ts and src/plugins/httpClient.ts until this file passes.
// Run:  npm run test:lab5
import { expect, test } from "@playwright/test";
import { TASKS_PATH, authHeaders, getToken } from "../src/constants/api";
import { buildTaskPayload } from "../src/helpers/task.helper";
import { callDelete, callGet, callPost } from "../src/plugins/httpClient";
import { ErrorSchema, TaskListSchema, TaskSchema } from "../src/schemas/task.schema";

const token = getToken();

let createdIds: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of createdIds) {
    await callDelete(request, `${TASKS_PATH}/${id}`, authHeaders());
  }
  createdIds = [];
});

test("List: statusCode and body are plain properties", { tag: "@public" }, async ({ request }) => {
  const response = await callGet(request, `${TASKS_PATH}?page[size]=2`);
  expect(response.statusCode).toBe(200);
  const list = TaskListSchema.parse(response.body);
  expect(list.data.length).toBeLessThanOrEqual(2);
});

test("Response has headers and a JSON content type", { tag: "@public" }, async ({ request }) => {
  const response = await callGet(request, `${TASKS_PATH}?page[size]=1`);
  expect(response.headers["content-type"]).toContain("json");
  expect(typeof response.statusText).toBe("string");
});

test("Error response is normalized too", { tag: "@public" }, async ({ request }) => {
  const response = await callGet(request, `${TASKS_PATH}/00000000-0000-7000-8000-000000000000`);
  expect(response.statusCode).toBe(404);
  const error = ErrorSchema.parse(response.body);
  expect(error.code).toBe("not_found");
});

test("Create without a token: 401", { tag: "@public" }, async ({ request }) => {
  const response = await callPost(request, TASKS_PATH, {}, buildTaskPayload());
  expect(response.statusCode).toBe(401);
});

test("Delete gives 204 and the body is null", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const createResponse = await callPost(request, TASKS_PATH, authHeaders(), buildTaskPayload());
  expect(createResponse.statusCode).toBe(201);
  const created = TaskSchema.parse(createResponse.body);

  const deleteResponse = await callDelete(request, `${TASKS_PATH}/${created.id}`, authHeaders());
  expect(deleteResponse.statusCode).toBe(204);
  expect(deleteResponse.body).toBeNull();
});

test("Create returns a task we can clean up", { tag: "@token" }, async ({ request }) => {
  test.skip(!token, "GOREST_TOKEN is not set");
  const response = await callPost(request, TASKS_PATH, authHeaders(), buildTaskPayload());
  expect(response.statusCode).toBe(201);
  const task = TaskSchema.parse(response.body);
  createdIds.push(task.id);
  expect(task.status).toBe("todo");
});
