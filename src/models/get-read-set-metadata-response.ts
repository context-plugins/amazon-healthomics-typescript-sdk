import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eTagSchema, type ETag } from "./etag.js";
import { readSetFilesSchema, type ReadSetFiles } from "./read-set-files.js";
import { sequenceInformationSchema, type SequenceInformation } from "./sequence-information.js";

export type GetReadSetMetadataResponse = {
  /** The read set's ID. */
  id: string;
  /** The read set's ARN. */
  arn: string;
  /** The read set's sequence store ID. */
  sequenceStoreId: string;
  /** The read set's subject ID. */
  subjectId?: string;
  /** The read set's sample ID. */
  sampleId?: string;
  /** The read set's status. */
  status: string;
  /** The read set's name. */
  name?: string;
  /** The read set's description. */
  description?: string;
  /** The read set's file type. */
  fileType: string;
  /** When the read set was created. */
  creationTime: string;
  sequenceInformation?: SequenceInformation;
  /** The read set's genome reference ARN. */
  referenceArn?: string;
  files?: ReadSetFiles;
  /**
   * The status message for a read set. It provides more detail as to why the read set has a status.
   */
  statusMessage?: string;
  /** The creation type of the read set. */
  creationType?: string;
  etag?: ETag;
  /** The read set's creation job ID. */
  creationJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReadSetMetadataResponseSchema: Schema<GetReadSetMetadataResponse> =
  s.object<GetReadSetMetadataResponse>(
    {
      id: s.string(),
      arn: s.string(),
      sequenceStoreId: s.string(),
      subjectId: s.optional(s.string()),
      sampleId: s.optional(s.string()),
      status: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      fileType: s.string(),
      creationTime: s.string(),
      sequenceInformation: s.optional(s.lazy(() => sequenceInformationSchema)),
      referenceArn: s.optional(s.string()),
      files: s.optional(s.lazy(() => readSetFilesSchema)),
      statusMessage: s.optional(s.string()),
      creationType: s.optional(s.string()),
      etag: s.optional(s.lazy(() => eTagSchema)),
      creationJobId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
