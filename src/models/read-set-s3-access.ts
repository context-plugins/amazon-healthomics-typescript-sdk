import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadSetS3Access = {
  /** The S3 URI for each read set file. */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetS3AccessSchema: Schema<ReadSetS3Access> = s.object<ReadSetS3Access>(
  {
    s3Uri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
