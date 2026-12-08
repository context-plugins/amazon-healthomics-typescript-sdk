import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadSetUploadPartListItem = {
  /** The number identifying the part in an upload. */
  partNumber: number;
  /** The size of the the part in an upload. */
  partSize: number;
  /** The origin of the part being direct uploaded. */
  partSource: string;
  /** A unique identifier used to confirm that parts are being added to the correct upload. */
  checksum: string;
  /** The time stamp for when a direct upload was created. */
  creationTime?: string;
  /** The time stamp for the most recent update to an uploaded part. */
  lastUpdatedTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetUploadPartListItemSchema: Schema<ReadSetUploadPartListItem> =
  s.object<ReadSetUploadPartListItem>(
    {
      partNumber: s.int(),
      partSize: s.int(),
      partSource: s.string(),
      checksum: s.string(),
      creationTime: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
