import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variantImportJobItemSchema, type VariantImportJobItem } from "./variant-import-job-item.js";

export type ListVariantImportJobsResponse = {
  /** A list of jobs. */
  variantImportJobs?: VariantImportJobItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVariantImportJobsResponseSchema: Schema<ListVariantImportJobsResponse> =
  s.object<ListVariantImportJobsResponse>(
    {
      variantImportJobs: s.optional(s.array(s.lazy(() => variantImportJobItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
