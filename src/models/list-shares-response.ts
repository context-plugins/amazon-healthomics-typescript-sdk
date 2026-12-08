import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shareDetailsSchema, type ShareDetails } from "./share-details.js";

export type ListSharesResponse = {
  /** The shares available and their metadata details. */
  shares: ShareDetails[];
  /**
   * Next token returned in the response of a previous ListSharesResponse call. Used to get the next
   * page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSharesResponseSchema: Schema<ListSharesResponse> = s.object<ListSharesResponse>(
  {
    shares: s.array(s.lazy(() => shareDetailsSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
