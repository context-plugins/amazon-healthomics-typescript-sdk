import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunCacheRequest = {
  /**
   * Default cache behavior for runs that use this cache. Supported values are: CACHE_ON_FAILURE:
   * Caches task outputs from completed tasks for runs that fail. This setting is useful if you're
   * debugging a workflow that fails after several tasks completed successfully. The subsequent run
   * uses the cache outputs for previously-completed tasks if the task definition, inputs, and
   * container in ECR are identical to the prior run. CACHE_ALWAYS: Caches task outputs from
   * completed tasks for all runs. This setting is useful in development mode, but do not use it in
   * a production setting. If you don't specify a
   */
  cacheBehavior?: string;
  /**
   * Specify the S3 location for storing the cached task outputs. This data must be immediately
   * accessible (not in an archived state).
   */
  cacheS3Location: string;
  /** Enter a description of the run cache. */
  description?: string;
  /** Enter a user-friendly name for the run cache. */
  name?: string;
  /**
   * A unique request token, to ensure idempotency. If you don't specify a token, Amazon Web
   * Services HealthOmics automatically generates a universally unique identifier (UUID) for the
   * request.
   */
  requestId: string;
  /** Specify one or more tags to associate with this run cache. */
  tags?: Record<string, string>;
  /**
   * The Amazon Web Services account ID of the expected owner of the S3 bucket for the run cache. If
   * not provided, your account ID is set as the owner of the bucket.
   */
  cacheBucketOwnerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runCacheRequestSchema: Schema<RunCacheRequest> = s.object<RunCacheRequest>(
  {
    cacheBehavior: s.optional(s.string()),
    cacheS3Location: s.string(),
    description: s.optional(s.string()),
    name: s.optional(s.string()),
    requestId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    cacheBucketOwnerId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
