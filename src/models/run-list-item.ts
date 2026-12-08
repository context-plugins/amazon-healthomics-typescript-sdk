import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunListItem = {
  /** The run's ARN. */
  arn?: string;
  /** The run's ID. */
  id?: string;
  /** The run's status. */
  status?: string;
  /** The run's workflow ID. */
  workflowId?: string;
  /** The run's batch ID. */
  batchId?: string;
  /** The run's name. */
  name?: string;
  /** The run's priority. */
  priority?: number;
  /**
   * The run's storage capacity in gibibytes. For dynamic storage, after the run has completed, this
   * value is the maximum amount of storage used during the run.
   */
  storageCapacity?: number;
  /** When the run was created. */
  creationTime?: Date;
  /** When the run started. */
  startTime?: Date;
  /** When the run stopped. */
  stopTime?: Date;
  /** The run's storage type. */
  storageType?: string;
  /** The name of the workflow version. */
  workflowVersionName?: string;
  /** The name of the workflow. */
  workflowName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runListItemSchema: Schema<RunListItem> = s.object<RunListItem>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    workflowId: s.optional(s.string()),
    batchId: s.optional(s.string()),
    name: s.optional(s.string()),
    priority: s.optional(s.int()),
    storageCapacity: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    stopTime: s.optional(s.dateTime()),
    storageType: s.optional(s.string()),
    workflowVersionName: s.optional(s.string()),
    workflowName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
