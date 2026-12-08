import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VcfOptions = {
  /** The file's ignore qual field setting. */
  ignoreQualField?: boolean;
  /** The file's ignore filter field setting. */
  ignoreFilterField?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vcfOptionsSchema: Schema<VcfOptions> = s.object<VcfOptions>(
  {
    ignoreQualField: s.optional(s.boolean()),
    ignoreFilterField: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
