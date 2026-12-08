import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubmissionSummary = {
  /** The number of successful start submissions. */
  successfulStartSubmissionCount?: number;
  /** The number of failed start submissions. */
  failedStartSubmissionCount?: number;
  /** The number of pending start submissions. */
  pendingStartSubmissionCount?: number;
  /** The number of successful cancel submissions. */
  successfulCancelSubmissionCount?: number;
  /** The number of failed cancel submissions. */
  failedCancelSubmissionCount?: number;
  /** The number of successful delete submissions. */
  successfulDeleteSubmissionCount?: number;
  /** The number of failed delete submissions. */
  failedDeleteSubmissionCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submissionSummarySchema: Schema<SubmissionSummary> = s.object<SubmissionSummary>(
  {
    successfulStartSubmissionCount: s.optional(s.int()),
    failedStartSubmissionCount: s.optional(s.int()),
    pendingStartSubmissionCount: s.optional(s.int()),
    successfulCancelSubmissionCount: s.optional(s.int()),
    failedCancelSubmissionCount: s.optional(s.int()),
    successfulDeleteSubmissionCount: s.optional(s.int()),
    failedDeleteSubmissionCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
