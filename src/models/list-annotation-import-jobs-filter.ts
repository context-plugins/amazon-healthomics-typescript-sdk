import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAnnotationImportJobsFilter = {
  /** A status to filter on. */
  status?: string;
  /** A store name to filter on. */
  storeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationImportJobsFilterSchema: Schema<ListAnnotationImportJobsFilter> =
  s.object<ListAnnotationImportJobsFilter>(
    {
      status: s.optional(s.string()),
      storeName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
