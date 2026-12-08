import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runGroupListItemSchema, type RunGroupListItem } from "./run-group-list-item.js";

export type ListRunGroupsResponse = {
  /** A list of groups. */
  items?: RunGroupListItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunGroupsResponseSchema: Schema<ListRunGroupsResponse> = s.object<ListRunGroupsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => runGroupListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
