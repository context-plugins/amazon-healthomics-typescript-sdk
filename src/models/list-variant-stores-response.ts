import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variantStoreItemSchema, type VariantStoreItem } from "./variant-store-item.js";

export type ListVariantStoresResponse = {
  /** A list of variant stores. */
  variantStores?: VariantStoreItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVariantStoresResponseSchema: Schema<ListVariantStoresResponse> =
  s.object<ListVariantStoresResponse>(
    {
      variantStores: s.optional(s.array(s.lazy(() => variantStoreItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
