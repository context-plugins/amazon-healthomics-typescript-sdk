import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multipartReadSetUploadListItemSchema,
  type MultipartReadSetUploadListItem,
} from "./multipart-read-set-upload-list-item.js";

export type ListMultipartReadSetUploadsResponse = {
  /**
   * Next token returned in the response of a previous ListMultipartReadSetUploads call. Used to get
   * the next page of results.
   */
  nextToken?: string;
  /** An array of multipart uploads. */
  uploads?: MultipartReadSetUploadListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMultipartReadSetUploadsResponseSchema: Schema<ListMultipartReadSetUploadsResponse> =
  s.object<ListMultipartReadSetUploadsResponse>(
    {
      nextToken: s.optional(s.string()),
      uploads: s.optional(s.array(s.lazy(() => multipartReadSetUploadListItemSchema))),
    },
    { additionalProperties: s.json() },
  );
