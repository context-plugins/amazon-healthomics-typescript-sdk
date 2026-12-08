import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ETag = {
  /** The algorithm used to calculate the read set’s ETag(s). */
  algorithm?: string;
  /** The ETag hash calculated on Source1 of the read set. */
  source1?: string;
  /** The ETag hash calculated on Source2 of the read set. */
  source2?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eTagSchema: Schema<ETag> = s.object<ETag>(
  {
    algorithm: s.optional(s.string()),
    source1: s.optional(s.string()),
    source2: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
