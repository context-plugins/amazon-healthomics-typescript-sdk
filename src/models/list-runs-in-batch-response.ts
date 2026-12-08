import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runBatchListItemSchema, type RunBatchListItem } from "./run-batch-list-item.js";

export type ListRunsInBatchResponse = {
  /** A list of run entries in the batch. See RunBatchListItem. */
  runs?: RunBatchListItem[];
  /**
   * A pagination token to retrieve the next page of results. Absent when the last run has been
   * returned.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunsInBatchResponseSchema: Schema<ListRunsInBatchResponse> =
  s.object<ListRunsInBatchResponse>(
    {
      runs: s.optional(s.array(s.lazy(() => runBatchListItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
