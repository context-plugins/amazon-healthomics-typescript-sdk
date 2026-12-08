import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunBatchCancelRequest = {
  /** The identifier portion of the run batch ARN. */
  batchId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runBatchCancelRequestSchema: Schema<RunBatchCancelRequest> = s.object<RunBatchCancelRequest>(
  {
    batchId: s.string(),
  },
  { additionalProperties: s.json() },
);
