import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunBatchListItem = {
  /**
   * The customer-provided identifier for the run configuration. Use this to correlate results back
   * to the input configuration provided in inlineSettings or s3UriSettings.
   */
  runSettingId?: string;
  /** The HealthOmics-generated identifier for the workflow run. Empty if submission failed. */
  runId?: string;
  /** The universally unique identifier (UUID) for the run. */
  runInternalUuid?: string;
  /** The unique ARN of the workflow run. */
  runArn?: string;
  /** The submission outcome for this run. */
  submissionStatus?: string;
  /**
   * The error category for a failed submission. See the run-level failure table in the HealthOmics
   * User Guide for details on each value.
   */
  submissionFailureReason?: string;
  /** A detailed message describing the submission failure. */
  submissionFailureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runBatchListItemSchema: Schema<RunBatchListItem> = s.object<RunBatchListItem>(
  {
    runSettingId: s.optional(s.string()),
    runId: s.optional(s.string()),
    runInternalUuid: s.optional(s.string()),
    runArn: s.optional(s.string()),
    submissionStatus: s.optional(s.string()),
    submissionFailureReason: s.optional(s.string()),
    submissionFailureMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
