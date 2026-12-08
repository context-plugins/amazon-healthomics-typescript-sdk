import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listVariantImportJobsFilterSchema,
  type ListVariantImportJobsFilter,
} from "./list-variant-import-jobs-filter.js";

export type ImportVariantsRequest = {
  /** A list of job IDs. */
  ids?: string[];
  filter?: ListVariantImportJobsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVariantsRequestSchema: Schema<ImportVariantsRequest> = s.object<ImportVariantsRequest>(
  {
    ids: s.optional(s.array(s.string())),
    filter: s.optional(s.lazy(() => listVariantImportJobsFilterSchema)),
  },
  { additionalProperties: s.json() },
);
