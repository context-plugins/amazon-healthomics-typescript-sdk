import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importReadSetJobItemSchema, type ImportReadSetJobItem } from "./import-read-set-job-item.js";

export type ListReadSetImportJobsResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of jobs. */
  importJobs?: ImportReadSetJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReadSetImportJobsResponseSchema: Schema<ListReadSetImportJobsResponse> =
  s.object<ListReadSetImportJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      importJobs: s.optional(s.array(s.lazy(() => importReadSetJobItemSchema))),
    },
    { additionalProperties: s.json() },
  );
