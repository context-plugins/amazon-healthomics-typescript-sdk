import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultRunSettingSchema, type DefaultRunSetting } from "./default-run-setting.js";
import { runSummarySchema, type RunSummary } from "./run-summary.js";
import { submissionSummarySchema, type SubmissionSummary } from "./submission-summary.js";

export type GetBatchResponse = {
  /** The identifier portion of the run batch ARN. */
  id?: string;
  /** The unique ARN of the run batch. */
  arn?: string;
  /** The universally unique identifier (UUID) for the run batch. */
  uuid?: string;
  /** The optional user-friendly name of the batch. */
  name?: string;
  /**
   * The current status of the run batch. Possible values: CREATING (initial setup), PENDING (ready
   * to submit runs), SUBMITTING (submitting runs), INPROGRESS (runs executing), STOPPING
   * (cancellation in progress), PROCESSED (all runs completed), CANCELLED (batch cancelled), FAILED
   * (batch failed), RUNS_DELETING (deleting runs), RUNS_DELETE_FAILED (run deletion failed for some
   * or all runs), RUNS_DELETED (runs deleted).
   */
  status?: string;
  /** Amazon Web Services tags associated with the run batch. */
  tags?: Record<string, string>;
  /** The total number of runs in the batch. */
  totalRuns?: number;
  defaultRunSetting?: DefaultRunSetting;
  submissionSummary?: SubmissionSummary;
  runSummary?: RunSummary;
  /** The timestamp when the batch was created. */
  creationTime?: Date;
  /** The timestamp when all run submissions completed. */
  submittedTime?: Date;
  /** The timestamp when all run executions completed. */
  processedTime?: Date;
  /** The timestamp when the batch transitioned to a FAILED status. */
  failedTime?: Date;
  /** A description of the batch failure. Present only when status is FAILED. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchResponseSchema: Schema<GetBatchResponse> = s.object<GetBatchResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    uuid: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    totalRuns: s.optional(s.int()),
    defaultRunSetting: s.optional(s.lazy(() => defaultRunSettingSchema)),
    submissionSummary: s.optional(s.lazy(() => submissionSummarySchema)),
    runSummary: s.optional(s.lazy(() => runSummarySchema)),
    creationTime: s.optional(s.dateTime()),
    submittedTime: s.optional(s.dateTime()),
    processedTime: s.optional(s.dateTime()),
    failedTime: s.optional(s.dateTime()),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
