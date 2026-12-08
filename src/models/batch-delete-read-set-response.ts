import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readSetBatchErrorSchema, type ReadSetBatchError } from "./read-set-batch-error.js";

export type BatchDeleteReadSetResponse = {
  /** Errors returned by individual delete operations. */
  errors?: ReadSetBatchError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteReadSetResponseSchema: Schema<BatchDeleteReadSetResponse> =
  s.object<BatchDeleteReadSetResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => readSetBatchErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
