import type { APIRequestContext, APIResponse as RawResponse } from "@playwright/test";
import type { APIResponse } from "../types/api.types";

// Lab 5, step 2: turn Playwright's raw response into our APIResponse. Every call goes through normalize().
// Rules: 204 -> body is null. JSON content type -> body from raw.json(). Anything else -> raw.text().
// Course rule: no ternary (? :). Use if / else.
async function normalize(raw: RawResponse): Promise<APIResponse> {
  throw new Error("TODO Lab 5: normalize the response");
}

export async function callGet(
  request: APIRequestContext,
  url: string,
  headers: Record<string, string> = {},
): Promise<APIResponse> {
  // TODO Lab 5: request.get(url, { headers }) then normalize(...)
  throw new Error("TODO Lab 5: callGet");
}

export async function callPost(
  request: APIRequestContext,
  url: string,
  headers: Record<string, string>,
  data: unknown,
): Promise<APIResponse> {
  // TODO Lab 5: request.post(url, { headers, data }) then normalize(...)
  throw new Error("TODO Lab 5: callPost");
}

export async function callDelete(
  request: APIRequestContext,
  url: string,
  headers: Record<string, string>,
): Promise<APIResponse> {
  // TODO Lab 5: request.delete(url, { headers }) then normalize(...)
  throw new Error("TODO Lab 5: callDelete");
}
