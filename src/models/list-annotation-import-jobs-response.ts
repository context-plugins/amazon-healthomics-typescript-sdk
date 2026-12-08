import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { annotationImportJobItemSchema, type AnnotationImportJobItem } from "./annotation-import-job-item.js";

export type ListAnnotationImportJobsResponse = {
  /** A list of jobs. */
  annotationImportJobs?: AnnotationImportJobItem[];
  /**
   * Specifies the pagination token from a previous request to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationImportJobsResponseSchema: Schema<ListAnnotationImportJobsResponse> =
  s.object<ListAnnotationImportJobsResponse>(
    {
      annotationImportJobs: s.optional(s.array(s.lazy(() => annotationImportJobItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
