import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  readSetUploadPartListItemSchema,
  type ReadSetUploadPartListItem,
} from "./read-set-upload-part-list-item.js";

export type ListReadSetUploadPartsResponse = {
  /**
   * Next token returned in the response of a previous ListReadSetUploadParts call. Used to get the
   * next page of results.
   */
  nextToken?: string;
  /** An array of upload parts. */
  parts?: ReadSetUploadPartListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReadSetUploadPartsResponseSchema: Schema<ListReadSetUploadPartsResponse> =
  s.object<ListReadSetUploadPartsResponse>(
    {
      nextToken: s.optional(s.string()),
      parts: s.optional(s.array(s.lazy(() => readSetUploadPartListItemSchema))),
    },
    { additionalProperties: s.json() },
  );
