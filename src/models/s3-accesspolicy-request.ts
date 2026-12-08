import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3AccesspolicyRequest = {
  /** The resource policy that controls S3 access to the store. */
  s3AccessPolicy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3AccesspolicyRequestSchema: Schema<S3AccesspolicyRequest> = s.object<S3AccesspolicyRequest>(
  {
    s3AccessPolicy: s.string(),
  },
  { additionalProperties: s.json() },
);
