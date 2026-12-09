import type { APIRequestContext } from "@playwright/test";
import type { Task } from "../../schemas/task.schema";
import type { APIResponse, TaskPayload } from "../../types/api.types";
import { step } from "../../utils/decorators";

// Lab 6: one service class per resource. The spec says WHAT to do; this class knows HOW.
// Two kinds of method:
//   call   -> send the request and return APIResponse (use callGet/callPost/callDelete). No expect here.
//   verify -> check the response (expect + schema.parse) and return the parsed value.
// Put @step("...") on every method that is not buildPayload. Then open the HTML report and find the steps.
// You will need these imports as you go: expect, TASKS_PATH, authHeaders, buildTaskPayload,
// callGet/callPost/callDelete, ErrorSchema/TaskListSchema/TaskSchema.
export class TasksService {
  buildPayload(overrides: Partial<TaskPayload> = {}): TaskPayload {
    throw new Error("TODO Lab 6: return buildTaskPayload(overrides)");
  }

  // ---- call ----
  @step("POST /tasks")
  async create(request: APIRequestContext, payload: TaskPayload): Promise<APIResponse> {
    throw new Error("TODO Lab 6: POST TASKS_PATH with authHeaders() and the payload");
  }

  @step("POST /tasks without token")
  async createWithoutToken(request: APIRequestContext, payload: TaskPayload): Promise<APIResponse> {
    throw new Error("TODO Lab 6: POST TASKS_PATH with empty headers {}");
  }

  @step("GET /tasks/{id}")
  async get(request: APIRequestContext, id: string): Promise<APIResponse> {
    throw new Error("TODO Lab 6: GET `${TASKS_PATH}/${id}`");
  }

  @step("GET /tasks (list)")
  async list(request: APIRequestContext, pageSize: number): Promise<APIResponse> {
    throw new Error("TODO Lab 6: GET `${TASKS_PATH}?page[size]=${pageSize}`");
  }

  @step("DELETE /tasks/{id}")
  async remove(request: APIRequestContext, id: string): Promise<APIResponse> {
    throw new Error("TODO Lab 6: DELETE `${TASKS_PATH}/${id}` with authHeaders()");
  }

  // ---- verify ----
  @step("Verify 201 and TaskSchema")
  async verifyCreated(response: APIResponse): Promise<Task> {
    throw new Error("TODO Lab 6: expect 201, then return TaskSchema.parse(response.body)");
  }

  @step("Verify 200 and TaskSchema")
  async verifyTask(response: APIResponse): Promise<Task> {
    throw new Error("TODO Lab 6: expect 200, then return TaskSchema.parse(response.body)");
  }

  @step("Verify 200 and TaskListSchema")
  async verifyList(response: APIResponse, maxItems: number): Promise<void> {
    throw new Error("TODO Lab 6: expect 200, parse TaskListSchema, expect data.length <= maxItems");
  }

  @step("Verify 204 and empty body")
  async verifyDeleted(response: APIResponse): Promise<void> {
    throw new Error("TODO Lab 6: expect 204 and body null");
  }

  @step("Verify error response")
  async verifyError(response: APIResponse, status: number, code: string): Promise<void> {
    throw new Error("TODO Lab 6: expect the status, parse ErrorSchema, expect the code");
  }
}

export const onTasks = new TasksService();
