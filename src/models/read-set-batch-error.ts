import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadSetBatchError = {
  /** The error's ID. */
  id: string;
  /** The error's code. */
  code: string;
  /** The error's message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetBatchErrorSchema: Schema<ReadSetBatchError> = s.object<ReadSetBatchError>(
  {
    id: s.string(),
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
