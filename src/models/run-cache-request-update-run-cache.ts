import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunCacheRequestUpdateRunCache = {
  /** Update the default run cache behavior. */
  cacheBehavior?: string;
  /** Update the run cache description. */
  description?: string;
  /** Update the name of the run cache. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runCacheRequestUpdateRunCacheSchema: Schema<RunCacheRequestUpdateRunCache> =
  s.object<RunCacheRequestUpdateRunCache>(
    {
      cacheBehavior: s.optional(s.string()),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
