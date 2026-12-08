import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceStoreS3AccessSchema, type SequenceStoreS3Access } from "./sequence-store-s3-access.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type UpdateSequenceStoreResponse = {
  /** The ID of the sequence store. */
  id: string;
  /** The ARN of the sequence store. */
  arn: string;
  /** The name of the sequence store. */
  name?: string;
  /** Description of the sequence store. */
  description?: string;
  sseConfig?: SseConfig;
  /** The time when the store was created. */
  creationTime: string;
  /** The last-updated time of the Sequence Store. */
  updateTime?: string;
  /**
   * The tags keys to propagate to the S3 objects associated with read sets in the sequence store.
   */
  propagatedSetLevelTags?: string[];
  /** The status of the sequence store. */
  status?: string;
  /** The status message of the sequence store. */
  statusMessage?: string;
  /** The S3 URI of a bucket and folder to store Read Sets that fail to upload. */
  fallbackLocation?: string;
  s3Access?: SequenceStoreS3Access;
  /** The ETag algorithm family to use on ingested read sets. */
  eTagAlgorithmFamily?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSequenceStoreResponseSchema: Schema<UpdateSequenceStoreResponse> =
  s.object<UpdateSequenceStoreResponse>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
      creationTime: s.string(),
      updateTime: s.optional(s.string()),
      propagatedSetLevelTags: s.optional(s.array(s.string())),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      fallbackLocation: s.optional(s.string()),
      s3Access: s.optional(s.lazy(() => sequenceStoreS3AccessSchema)),
      eTagAlgorithmFamily: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
