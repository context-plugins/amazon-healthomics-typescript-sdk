import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunSummary = {
  /** The number of pending runs. */
  pendingRunCount?: number;
  /** The number of starting runs. */
  startingRunCount?: number;
  /** The number of running runs. */
  runningRunCount?: number;
  /** The number of stopping runs. */
  stoppingRunCount?: number;
  /** The number of completed runs. */
  completedRunCount?: number;
  /** The number of deleted runs. */
  deletedRunCount?: number;
  /** The number of failed runs. */
  failedRunCount?: number;
  /** The number of cancelled runs. */
  cancelledRunCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runSummarySchema: Schema<RunSummary> = s.object<RunSummary>(
  {
    pendingRunCount: s.optional(s.int()),
    startingRunCount: s.optional(s.int()),
    runningRunCount: s.optional(s.int()),
    stoppingRunCount: s.optional(s.int()),
    completedRunCount: s.optional(s.int()),
    deletedRunCount: s.optional(s.int()),
    failedRunCount: s.optional(s.int()),
    cancelledRunCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
