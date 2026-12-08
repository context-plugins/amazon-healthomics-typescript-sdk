import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceStoreFilterSchema, type SequenceStoreFilter } from "./sequence-store-filter.js";

export type SequencestoresRequest = {
  filter?: SequenceStoreFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoresRequestSchema: Schema<SequencestoresRequest> = s.object<SequencestoresRequest>(
  {
    filter: s.optional(s.lazy(() => sequenceStoreFilterSchema)),
  },
  { additionalProperties: s.json() },
);
