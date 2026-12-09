// Lab 5, step 1: describe the one shape every response will have.

// TODO Lab 5: add the four properties: statusCode (number), statusText (string),
// headers (Record<string, string>), body (unknown: null when the API sends no body).
// Then delete the "[key: string]: any" line (placeholder so the rest compiles).
export interface APIResponse {
  statusCode: number;
  [key: string]: any; // placeholder, remove in Lab 5
}

export interface TaskPayload {
  title: string;
  description?: string;
  status?: string;
  priority?: string; // a plain string on purpose: negative tests send wrong values
}
