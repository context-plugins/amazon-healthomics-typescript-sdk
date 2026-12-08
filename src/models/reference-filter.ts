import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReferenceFilter = {
  /** A name to filter on. */
  name?: string;
  /** An MD5 checksum to filter on. */
  md5?: string;
  /** The filter's start date. */
  createdAfter?: string;
  /** The filter's end date. */
  createdBefore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceFilterSchema: Schema<ReferenceFilter> = s.object<ReferenceFilter>(
  {
    name: s.optional(s.string()),
    md5: s.optional(s.string()),
    createdAfter: s.optional(s.string()),
    createdBefore: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
