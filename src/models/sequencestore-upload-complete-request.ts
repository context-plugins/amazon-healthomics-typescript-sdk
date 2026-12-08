import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  completeReadSetUploadPartListItemSchema,
  type CompleteReadSetUploadPartListItem,
} from "./complete-read-set-upload-part-list-item.js";

export type SequencestoreUploadCompleteRequest = {
  /** The individual uploads or parts of a multipart upload. */
  parts: CompleteReadSetUploadPartListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreUploadCompleteRequestSchema: Schema<SequencestoreUploadCompleteRequest> =
  s.object<SequencestoreUploadCompleteRequest>(
    {
      parts: s.array(s.lazy(() => completeReadSetUploadPartListItemSchema)),
    },
    { additionalProperties: s.json() },
  );
