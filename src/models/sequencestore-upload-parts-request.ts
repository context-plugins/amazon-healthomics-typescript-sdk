import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  readSetUploadPartListFilterSchema,
  type ReadSetUploadPartListFilter,
} from "./read-set-upload-part-list-filter.js";

export type SequencestoreUploadPartsRequest = {
  /** The source file for the upload part. */
  partSource: string;
  filter?: ReadSetUploadPartListFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreUploadPartsRequestSchema: Schema<SequencestoreUploadPartsRequest> =
  s.object<SequencestoreUploadPartsRequest>(
    {
      partSource: s.string(),
      filter: s.optional(s.lazy(() => readSetUploadPartListFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
