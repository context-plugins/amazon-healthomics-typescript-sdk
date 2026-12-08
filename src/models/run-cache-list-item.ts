import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunCacheListItem = {
  /** Unique resource identifier for the run cache. */
  arn?: string;
  /** Default cache behavior for the run cache. */
  cacheBehavior?: string;
  /** The S3 uri for the run cache data. */
  cacheS3Uri?: string;
  /** The time that this run cache was created (an ISO 8601 formatted string). */
  creationTime?: Date;
  /** The identifier for this run cache. */
  id?: string;
  /** The name of the run cache. */
  name?: string;
  /** The run cache status. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runCacheListItemSchema: Schema<RunCacheListItem> = s.object<RunCacheListItem>(
  {
    arn: s.optional(s.string()),
    cacheBehavior: s.optional(s.string()),
    cacheS3Uri: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
