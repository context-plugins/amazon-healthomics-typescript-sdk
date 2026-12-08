import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceStoreFilterSchema, type ReferenceStoreFilter } from "./reference-store-filter.js";

export type ReferencestoresRequest = {
  filter?: ReferenceStoreFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencestoresRequestSchema: Schema<ReferencestoresRequest> = s.object<ReferencestoresRequest>(
  {
    filter: s.optional(s.lazy(() => referenceStoreFilterSchema)),
  },
  { additionalProperties: s.json() },
);
