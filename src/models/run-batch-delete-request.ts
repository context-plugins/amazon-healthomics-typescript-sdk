import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunBatchDeleteRequest = {
  /** The identifier portion of the run batch ARN. */
  batchId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runBatchDeleteRequestSchema: Schema<RunBatchDeleteRequest> = s.object<RunBatchDeleteRequest>(
  {
    batchId: s.string(),
  },
  { additionalProperties: s.json() },
);
