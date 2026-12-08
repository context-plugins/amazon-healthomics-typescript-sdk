import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompleteReadSetUploadPartListItem = {
  /** A number identifying the part in a read set upload. */
  partNumber: number;
  /** The source file of the part being uploaded. */
  partSource: string;
  /** A unique identifier used to confirm that parts are being added to the correct upload. */
  checksum: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeReadSetUploadPartListItemSchema: Schema<CompleteReadSetUploadPartListItem> =
  s.object<CompleteReadSetUploadPartListItem>(
    {
      partNumber: s.int(),
      partSource: s.string(),
      checksum: s.string(),
    },
    { additionalProperties: s.json() },
  );
