import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceStoreDetailSchema, type SequenceStoreDetail } from "./sequence-store-detail.js";

export type ListSequenceStoresResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of sequence stores. */
  sequenceStores: SequenceStoreDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSequenceStoresResponseSchema: Schema<ListSequenceStoresResponse> =
  s.object<ListSequenceStoresResponse>(
    {
      nextToken: s.optional(s.string()),
      sequenceStores: s.array(s.lazy(() => sequenceStoreDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
