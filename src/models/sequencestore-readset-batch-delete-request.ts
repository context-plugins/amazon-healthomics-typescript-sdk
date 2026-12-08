import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequencestoreReadsetBatchDeleteRequest = {
  /** The read sets' IDs. */
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreReadsetBatchDeleteRequestSchema: Schema<SequencestoreReadsetBatchDeleteRequest> =
  s.object<SequencestoreReadsetBatchDeleteRequest>(
    {
      ids: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
