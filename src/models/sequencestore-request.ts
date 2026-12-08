import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3AccessConfigSchema, type S3AccessConfig } from "./s3-access-config.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type SequencestoreRequest = {
  /** A name for the store. */
  name: string;
  /** A description for the store. */
  description?: string;
  sseConfig?: SseConfig;
  /** Tags for the store. You can configure up to 50 tags. */
  tags?: Record<string, string>;
  /** An idempotency token used to dedupe retry requests so that duplicate runs are not created. */
  clientToken?: string;
  /**
   * An S3 location that is used to store files that have failed a direct upload. You can add or
   * change the fallbackLocation after creating a sequence store. This is not required if you are
   * uploading files from a different S3 bucket.
   */
  fallbackLocation?: string;
  /**
   * The ETag algorithm family to use for ingested read sets. The default value is MD5up. For more
   * information on ETags, see ETags and data provenance in the Amazon Web Services HealthOmics User
   * Guide.
   */
  eTagAlgorithmFamily?: string;
  /**
   * The tags keys to propagate to the S3 objects associated with read sets in the sequence store.
   * These tags can be used as input to add metadata to your read sets.
   */
  propagatedSetLevelTags?: string[];
  s3AccessConfig?: S3AccessConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreRequestSchema: Schema<SequencestoreRequest> = s.object<SequencestoreRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    fallbackLocation: s.optional(s.string()),
    eTagAlgorithmFamily: s.optional(s.string()),
    propagatedSetLevelTags: s.optional(s.array(s.string())),
    s3AccessConfig: s.optional(s.lazy(() => s3AccessConfigSchema)),
  },
  { additionalProperties: s.json() },
);
