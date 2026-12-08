import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportReadSetFilterSchema, type ExportReadSetFilter } from "./export-read-set-filter.js";

export type SequencestoreExportjobsRequest = {
  filter?: ExportReadSetFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreExportjobsRequestSchema: Schema<SequencestoreExportjobsRequest> =
  s.object<SequencestoreExportjobsRequest>(
    {
      filter: s.optional(s.lazy(() => exportReadSetFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
