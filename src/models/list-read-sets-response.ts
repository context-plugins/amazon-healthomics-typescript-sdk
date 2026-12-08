import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readSetListItemSchema, type ReadSetListItem } from "./read-set-list-item.js";

export type ListReadSetsResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of read sets. */
  readSets: ReadSetListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReadSetsResponseSchema: Schema<ListReadSetsResponse> = s.object<ListReadSetsResponse>(
  {
    nextToken: s.optional(s.string()),
    readSets: s.array(s.lazy(() => readSetListItemSchema)),
  },
  { additionalProperties: s.json() },
);
