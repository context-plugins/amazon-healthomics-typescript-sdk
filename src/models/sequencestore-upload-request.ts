import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequencestoreUploadRequest = {
  /** An idempotency token that can be used to avoid triggering multiple multipart uploads. */
  clientToken?: string;
  /** The type of file being uploaded. */
  sourceFileType: string;
  /** The source's subject ID. */
  subjectId: string;
  /** The source's sample ID. */
  sampleId: string;
  /** Where the source originated. */
  generatedFrom?: string;
  /** The ARN of the reference. */
  referenceArn?: string;
  /** The name of the read set. */
  name: string;
  /** The description of the read set. */
  description?: string;
  /** Any tags to add to the read set. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreUploadRequestSchema: Schema<SequencestoreUploadRequest> =
  s.object<SequencestoreUploadRequest>(
    {
      clientToken: s.optional(s.string()),
      sourceFileType: s.string(),
      subjectId: s.string(),
      sampleId: s.string(),
      generatedFrom: s.optional(s.string()),
      referenceArn: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
