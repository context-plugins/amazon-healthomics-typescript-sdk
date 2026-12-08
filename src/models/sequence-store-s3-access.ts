import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceStoreS3Access = {
  /** The S3 URI of the sequence store. */
  s3Uri?: string;
  /** This is ARN of the access point associated with the S3 bucket storing read sets. */
  s3AccessPointArn?: string;
  /** Location of the access logs. */
  accessLogLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceStoreS3AccessSchema: Schema<SequenceStoreS3Access> = s.object<SequenceStoreS3Access>(
  {
    s3Uri: s.optional(s.string()),
    s3AccessPointArn: s.optional(s.string()),
    accessLogLocation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
