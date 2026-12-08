import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runListItemSchema, type RunListItem } from "./run-list-item.js";

export type ListRunsResponse = {
  /** A list of runs. */
  items?: RunListItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunsResponseSchema: Schema<ListRunsResponse> = s.object<ListRunsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => runListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
