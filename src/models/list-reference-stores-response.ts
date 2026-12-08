import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceStoreDetailSchema, type ReferenceStoreDetail } from "./reference-store-detail.js";

export type ListReferenceStoresResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of reference stores. */
  referenceStores: ReferenceStoreDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReferenceStoresResponseSchema: Schema<ListReferenceStoresResponse> =
  s.object<ListReferenceStoresResponse>(
    {
      nextToken: s.optional(s.string()),
      referenceStores: s.array(s.lazy(() => referenceStoreDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
