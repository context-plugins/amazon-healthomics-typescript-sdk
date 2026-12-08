import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRunGroupResponse = {
  /** The group's ARN. */
  arn?: string;
  /** The group's ID. */
  id?: string;
  /** The group's name. */
  name?: string;
  /** The group's maximum number of CPUs to use. */
  maxCpus?: number;
  /** The maximum number of concurrent runs for the group. */
  maxRuns?: number;
  /** The group's maximum run time in minutes. */
  maxDuration?: number;
  /** When the group was created. */
  creationTime?: Date;
  /** The group's tags. */
  tags?: Record<string, string>;
  /** The maximum GPUs that can be used by a run group. */
  maxGpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunGroupResponseSchema: Schema<GetRunGroupResponse> = s.object<GetRunGroupResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    maxCpus: s.optional(s.int()),
    maxRuns: s.optional(s.int()),
    maxDuration: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    maxGpus: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
