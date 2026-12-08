import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadSetUploadPartListFilter = {
  /** Filters for read set uploads after a specified time. */
  createdAfter?: string;
  /** Filters for read set part uploads before a specified time. */
  createdBefore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetUploadPartListFilterSchema: Schema<ReadSetUploadPartListFilter> =
  s.object<ReadSetUploadPartListFilter>(
    {
      createdAfter: s.optional(s.string()),
      createdBefore: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
