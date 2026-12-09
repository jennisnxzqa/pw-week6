import { z } from "zod";

// Lab 4, step 2: schemas. Move the Zod schemas out of tests/lab04-pile.spec.ts into this file.
// Export all of them (the tests import ErrorSchema, TaskListSchema, TaskSchema) and the Task type.
// z.never() is a placeholder that rejects everything. Replace each one, and delete the ": z.ZodTypeAny" label
// (it only keeps TypeScript quiet while the schema is a placeholder).

export const MetaSchema: z.ZodTypeAny = z.never(); // TODO Lab 4

export const TaskSchema: z.ZodTypeAny = z.never(); // TODO Lab 4

export const TaskListSchema: z.ZodTypeAny = z.never(); // TODO Lab 4 (hint: use MetaSchema)

export const ErrorSchema: z.ZodTypeAny = z.never(); // TODO Lab 4

export type Task = z.infer<typeof TaskSchema>; // TODO Lab 4: becomes useful when TaskSchema is real
