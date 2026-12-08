import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runCacheListItemSchema, type RunCacheListItem } from "./run-cache-list-item.js";

export type ListRunCachesResponse = {
  /** Details about each run cache in the response. */
  items?: RunCacheListItem[];
  /**
   * Pagination token to retrieve additional run caches. If the response does not have a
   * nextTokenvalue, you have reached to the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunCachesResponseSchema: Schema<ListRunCachesResponse> = s.object<ListRunCachesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => runCacheListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
