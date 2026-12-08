import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceFilterSchema, type ReferenceFilter } from "./reference-filter.js";

export type ReferencestoreReferencesRequest = {
  filter?: ReferenceFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencestoreReferencesRequestSchema: Schema<ReferencestoreReferencesRequest> =
  s.object<ReferencestoreReferencesRequest>(
    {
      filter: s.optional(s.lazy(() => referenceFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
