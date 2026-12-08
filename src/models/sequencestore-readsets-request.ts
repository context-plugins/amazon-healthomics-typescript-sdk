import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readSetFilterSchema, type ReadSetFilter } from "./read-set-filter.js";

export type SequencestoreReadsetsRequest = {
  filter?: ReadSetFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreReadsetsRequestSchema: Schema<SequencestoreReadsetsRequest> =
  s.object<SequencestoreReadsetsRequest>(
    {
      filter: s.optional(s.lazy(() => readSetFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
