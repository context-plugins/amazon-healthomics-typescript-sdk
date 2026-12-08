import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunGroupRequestUpdateRunGroup = {
  /** A name for the group. */
  name?: string;
  /** The maximum number of CPUs to use. */
  maxCpus?: number;
  /** The maximum number of concurrent runs for the group. */
  maxRuns?: number;
  /** A maximum run time for the group in minutes. */
  maxDuration?: number;
  /** The maximum GPUs that can be used by a run group. */
  maxGpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runGroupRequestUpdateRunGroupSchema: Schema<RunGroupRequestUpdateRunGroup> =
  s.object<RunGroupRequestUpdateRunGroup>(
    {
      name: s.optional(s.string()),
      maxCpus: s.optional(s.int()),
      maxRuns: s.optional(s.int()),
      maxDuration: s.optional(s.int()),
      maxGpus: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
