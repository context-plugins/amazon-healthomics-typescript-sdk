import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importReferenceJobItemSchema, type ImportReferenceJobItem } from "./import-reference-job-item.js";

export type ListReferenceImportJobsResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A lis of jobs. */
  importJobs?: ImportReferenceJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReferenceImportJobsResponseSchema: Schema<ListReferenceImportJobsResponse> =
  s.object<ListReferenceImportJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      importJobs: s.optional(s.array(s.lazy(() => importReferenceJobItemSchema))),
    },
    { additionalProperties: s.json() },
  );
