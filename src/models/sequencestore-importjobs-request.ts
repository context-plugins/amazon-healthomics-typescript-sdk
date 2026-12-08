import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importReadSetFilterSchema, type ImportReadSetFilter } from "./import-read-set-filter.js";

export type SequencestoreImportjobsRequest = {
  filter?: ImportReadSetFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreImportjobsRequestSchema: Schema<SequencestoreImportjobsRequest> =
  s.object<SequencestoreImportjobsRequest>(
    {
      filter: s.optional(s.lazy(() => importReadSetFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
