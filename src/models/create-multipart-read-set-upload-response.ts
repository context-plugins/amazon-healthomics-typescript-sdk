import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMultipartReadSetUploadResponse = {
  /** The sequence store ID for the store that the read set will be created in. */
  sequenceStoreId: string;
  /** The ID for the initiated multipart upload. */
  uploadId: string;
  /** The file type of the read set source. */
  sourceFileType: string;
  /** The source's subject ID. */
  subjectId: string;
  /** The source's sample ID. */
  sampleId: string;
  /** The source of the read set. */
  generatedFrom?: string;
  /** The read set source's reference ARN. */
  referenceArn: string;
  /** The name of the read set. */
  name?: string;
  /** The description of the read set. */
  description?: string;
  /** The tags to add to the read set. */
  tags?: Record<string, string>;
  /** The creation time of the multipart upload. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMultipartReadSetUploadResponseSchema: Schema<CreateMultipartReadSetUploadResponse> =
  s.object<CreateMultipartReadSetUploadResponse>(
    {
      sequenceStoreId: s.string(),
      uploadId: s.string(),
      sourceFileType: s.string(),
      subjectId: s.string(),
      sampleId: s.string(),
      generatedFrom: s.optional(s.string()),
      referenceArn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
