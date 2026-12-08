import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listAnnotationImportJobsFilterSchema,
  type ListAnnotationImportJobsFilter,
} from "./list-annotation-import-jobs-filter.js";

export type ImportAnnotationsRequest = {
  /** IDs of annotation import jobs to retrieve. */
  ids?: string[];
  filter?: ListAnnotationImportJobsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAnnotationsRequestSchema: Schema<ImportAnnotationsRequest> =
  s.object<ImportAnnotationsRequest>(
    {
      ids: s.optional(s.array(s.string())),
      filter: s.optional(s.lazy(() => listAnnotationImportJobsFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
