import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3AccessConfigSchema, type S3AccessConfig } from "./s3-access-config.js";

export type SequencestoreRequestUpdateSequenceStore = {
  /** A name for the sequence store. */
  name?: string;
  /** A description for the sequence store. */
  description?: string;
  /** To ensure that requests don't run multiple times, specify a unique token for each request. */
  clientToken?: string;
  /** The S3 URI of a bucket and folder to store Read Sets that fail to upload. */
  fallbackLocation?: string;
  /**
   * The tags keys to propagate to the S3 objects associated with read sets in the sequence store.
   */
  propagatedSetLevelTags?: string[];
  s3AccessConfig?: S3AccessConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreRequestUpdateSequenceStoreSchema: Schema<SequencestoreRequestUpdateSequenceStore> =
  s.object<SequencestoreRequestUpdateSequenceStore>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      fallbackLocation: s.optional(s.string()),
      propagatedSetLevelTags: s.optional(s.array(s.string())),
      s3AccessConfig: s.optional(s.lazy(() => s3AccessConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
