import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceStoreFilter = {
  /** A name to filter on. */
  name?: string;
  /** The filter's start date. */
  createdAfter?: string;
  /** The filter's end date. */
  createdBefore?: string;
  /** Filter results based on status. */
  status?: string;
  /** Filter results based on stores updated after the specified time. */
  updatedAfter?: string;
  /** Filter results based on stores updated before the specified time. */
  updatedBefore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceStoreFilterSchema: Schema<SequenceStoreFilter> = s.object<SequenceStoreFilter>(
  {
    name: s.optional(s.string()),
    createdAfter: s.optional(s.string()),
    createdBefore: s.optional(s.string()),
    status: s.optional(s.string()),
    updatedAfter: s.optional(s.string()),
    updatedBefore: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
