import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listVariantStoresFilterSchema, type ListVariantStoresFilter } from "./list-variant-stores-filter.js";

export type VariantStoresRequest = {
  /** A list of store IDs. */
  ids?: string[];
  filter?: ListVariantStoresFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantStoresRequestSchema: Schema<VariantStoresRequest> = s.object<VariantStoresRequest>(
  {
    ids: s.optional(s.array(s.string())),
    filter: s.optional(s.lazy(() => listVariantStoresFilterSchema)),
  },
  { additionalProperties: s.json() },
);
