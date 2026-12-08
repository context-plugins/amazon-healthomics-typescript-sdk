import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3AccessConfig = {
  /** Location of the access logs. */
  accessLogLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3AccessConfigSchema: Schema<S3AccessConfig> = s.object<S3AccessConfig>(
  {
    accessLogLocation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
