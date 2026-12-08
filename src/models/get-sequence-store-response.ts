import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceStoreS3AccessSchema, type SequenceStoreS3Access } from "./sequence-store-s3-access.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type GetSequenceStoreResponse = {
  /** The store's ID. */
  id: string;
  /** The store's ARN. */
  arn: string;
  /** The store's name. */
  name?: string;
  /** The store's description. */
  description?: string;
  sseConfig?: SseConfig;
  /** When the store was created. */
  creationTime: string;
  /** An S3 location that is used to store files that have failed a direct upload. */
  fallbackLocation?: string;
  s3Access?: SequenceStoreS3Access;
  /** The algorithm family of the ETag. */
  eTagAlgorithmFamily?: string;
  /** The status of the sequence store. */
  status?: string;
  /** The status message of the sequence store. */
  statusMessage?: string;
  /**
   * The tags keys to propagate to the S3 objects associated with read sets in the sequence store.
   */
  propagatedSetLevelTags?: string[];
  /** The last-updated time of the sequence store. */
  updateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSequenceStoreResponseSchema: Schema<GetSequenceStoreResponse> =
  s.object<GetSequenceStoreResponse>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
      creationTime: s.string(),
      fallbackLocation: s.optional(s.string()),
      s3Access: s.optional(s.lazy(() => sequenceStoreS3AccessSchema)),
      eTagAlgorithmFamily: s.optional(s.string()),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      propagatedSetLevelTags: s.optional(s.array(s.string())),
      updateTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
