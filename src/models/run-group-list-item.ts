import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunGroupListItem = {
  /** The group's ARN. */
  arn?: string;
  /** The group's ID. */
  id?: string;
  /** The group's name. */
  name?: string;
  /** The group's maximum CPU count setting. */
  maxCpus?: number;
  /** The group's maximum concurrent run setting. */
  maxRuns?: number;
  /** The group's maximum duration setting in minutes. */
  maxDuration?: number;
  /** When the group was created. */
  creationTime?: Date;
  /** The maximum GPUs that can be used by a run group. */
  maxGpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runGroupListItemSchema: Schema<RunGroupListItem> = s.object<RunGroupListItem>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    maxCpus: s.optional(s.int()),
    maxRuns: s.optional(s.int()),
    maxDuration: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    maxGpus: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
