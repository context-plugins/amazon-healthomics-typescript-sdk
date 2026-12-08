import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportReadSetJobDetailSchema, type ExportReadSetJobDetail } from "./export-read-set-job-detail.js";

export type ListReadSetExportJobsResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of jobs. */
  exportJobs?: ExportReadSetJobDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReadSetExportJobsResponseSchema: Schema<ListReadSetExportJobsResponse> =
  s.object<ListReadSetExportJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      exportJobs: s.optional(s.array(s.lazy(() => exportReadSetJobDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
