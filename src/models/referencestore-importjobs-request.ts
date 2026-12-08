import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importReferenceFilterSchema, type ImportReferenceFilter } from "./import-reference-filter.js";

export type ReferencestoreImportjobsRequest = {
  filter?: ImportReferenceFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencestoreImportjobsRequestSchema: Schema<ReferencestoreImportjobsRequest> =
  s.object<ReferencestoreImportjobsRequest>(
    {
      filter: s.optional(s.lazy(() => importReferenceFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
