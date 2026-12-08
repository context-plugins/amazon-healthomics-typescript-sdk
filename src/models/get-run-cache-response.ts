import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRunCacheResponse = {
  /** Unique resource identifier for the run cache. */
  arn?: string;
  /** The default cache behavior for runs using this cache. */
  cacheBehavior?: string;
  /** The identifier of the bucket owner. */
  cacheBucketOwnerId?: string;
  /** The S3 URI where the cache data is stored. */
  cacheS3Uri?: string;
  /** Creation time of the run cache (an ISO 8601 formatted string). */
  creationTime?: Date;
  /** The run cache description. */
  description?: string;
  /** The run cache ID. */
  id?: string;
  /** The run cache name. */
  name?: string;
  /** The run cache status. */
  status?: string;
  /** The tags associated with the run cache. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunCacheResponseSchema: Schema<GetRunCacheResponse> = s.object<GetRunCacheResponse>(
  {
    arn: s.optional(s.string()),
    cacheBehavior: s.optional(s.string()),
    cacheBucketOwnerId: s.optional(s.string()),
    cacheS3Uri: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
