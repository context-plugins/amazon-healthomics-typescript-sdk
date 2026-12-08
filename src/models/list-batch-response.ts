import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchListItemSchema, type BatchListItem } from "./batch-list-item.js";

export type ListBatchResponse = {
  /** A list of batch summary objects. See BatchListItem. */
  items?: BatchListItem[];
  /**
   * A pagination token to retrieve the next page of results. Absent when no further results are
   * available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBatchResponseSchema: Schema<ListBatchResponse> = s.object<ListBatchResponse>(
  {
    items: s.optional(s.array(s.lazy(() => batchListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
