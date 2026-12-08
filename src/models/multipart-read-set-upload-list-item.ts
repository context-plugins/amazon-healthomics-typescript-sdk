import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultipartReadSetUploadListItem = {
  /** The sequence store ID used for the multipart upload. */
  sequenceStoreId: string;
  /** The ID for the initiated multipart upload. */
  uploadId: string;
  /** The type of file the read set originated from. */
  sourceFileType: string;
  /** The read set source's subject ID. */
  subjectId: string;
  /** The read set source's sample ID. */
  sampleId: string;
  /** The source of an uploaded part. */
  generatedFrom: string;
  /** The source's reference ARN. */
  referenceArn: string;
  /** The name of a read set. */
  name?: string;
  /** The description of a read set. */
  description?: string;
  /** Any tags you wish to add to a read set. */
  tags?: Record<string, string>;
  /** The time stamp for when a direct upload was created. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multipartReadSetUploadListItemSchema: Schema<MultipartReadSetUploadListItem> =
  s.object<MultipartReadSetUploadListItem>(
    {
      sequenceStoreId: s.string(),
      uploadId: s.string(),
      sourceFileType: s.string(),
      subjectId: s.string(),
      sampleId: s.string(),
      generatedFrom: s.string(),
      referenceArn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
