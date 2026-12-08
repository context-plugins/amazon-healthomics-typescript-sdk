import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activateReadSetJobItemSchema, type ActivateReadSetJobItem } from "./activate-read-set-job-item.js";

export type ListReadSetActivationJobsResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of jobs. */
  activationJobs?: ActivateReadSetJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReadSetActivationJobsResponseSchema: Schema<ListReadSetActivationJobsResponse> =
  s.object<ListReadSetActivationJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      activationJobs: s.optional(s.array(s.lazy(() => activateReadSetJobItemSchema))),
    },
    { additionalProperties: s.json() },
  );
