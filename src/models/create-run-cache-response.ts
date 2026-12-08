import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRunCacheResponse = {
  /** Unique resource identifier for the run cache. */
  arn?: string;
  /** Identifier for the run cache. */
  id?: string;
  /** Run cache status. */
  status?: string;
  /** The tags associated with this run cache. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRunCacheResponseSchema: Schema<CreateRunCacheResponse> = s.object<CreateRunCacheResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
