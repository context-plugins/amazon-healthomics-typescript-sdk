import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eTagSchema, type ETag } from "./etag.js";
import { sequenceInformationSchema, type SequenceInformation } from "./sequence-information.js";

export type ReadSetListItem = {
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
  /** The read set's genome reference ARN. */
  referenceArn?: string;
  /** The read set's file type. */
  fileType: string;
  sequenceInformation?: SequenceInformation;
  /** When the read set was created. */
  creationTime: string;
  /** The status for a read set. It provides more detail as to why the read set has a status. */
  statusMessage?: string;
  /** The creation type of the read set. */
  creationType?: string;
  etag?: ETag;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetListItemSchema: Schema<ReadSetListItem> = s.object<ReadSetListItem>(
  {
    id: s.string(),
    arn: s.string(),
    sequenceStoreId: s.string(),
    subjectId: s.optional(s.string()),
    sampleId: s.optional(s.string()),
    status: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    referenceArn: s.optional(s.string()),
    fileType: s.string(),
    sequenceInformation: s.optional(s.lazy(() => sequenceInformationSchema)),
    creationTime: s.string(),
    statusMessage: s.optional(s.string()),
    creationType: s.optional(s.string()),
    etag: s.optional(s.lazy(() => eTagSchema)),
  },
  { additionalProperties: s.json() },
);
