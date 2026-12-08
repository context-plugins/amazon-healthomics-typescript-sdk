import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchListItem = {
  /** The batch identifier. */
  id?: string;
  /** The batch name. */
  name?: string;
  /** The current batch status. */
  status?: string;
  /** The timestamp when the batch was created. */
  createdAt?: Date;
  /** The total number of runs in the batch. */
  totalRuns?: number;
  /** The identifier of the workflow used for the batch. */
  workflowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchListItemSchema: Schema<BatchListItem> = s.object<BatchListItem>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    totalRuns: s.optional(s.int()),
    workflowId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
