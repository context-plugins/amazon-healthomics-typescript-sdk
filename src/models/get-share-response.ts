import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shareDetailsSchema, type ShareDetails } from "./share-details.js";

export type GetShareResponse = {
  share?: ShareDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getShareResponseSchema: Schema<GetShareResponse> = s.object<GetShareResponse>(
  {
    share: s.optional(s.lazy(() => shareDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
