import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunGroupRequest = {
  /** A name for the group. */
  name?: string;
  /**
   * The maximum number of CPUs that can run concurrently across all active runs in the run group.
   */
  maxCpus?: number;
  /** The maximum number of runs that can be running at the same time. */
  maxRuns?: number;
  /**
   * The maximum time for each run (in minutes). If a run exceeds the maximum run time, the run
   * fails automatically.
   */
  maxDuration?: number;
  /** Tags for the group. */
  tags?: Record<string, string>;
  /** To ensure that requests don't run multiple times, specify a unique ID for each request. */
  requestId: string;
  /**
   * The maximum number of GPUs that can run concurrently across all active runs in the run group.
   */
  maxGpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runGroupRequestSchema: Schema<RunGroupRequest> = s.object<RunGroupRequest>(
  {
    name: s.optional(s.string()),
    maxCpus: s.optional(s.int()),
    maxRuns: s.optional(s.int()),
    maxDuration: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    requestId: s.string(),
    maxGpus: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
