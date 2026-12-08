import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskListItem = {
  /** The task's ID. */
  taskId?: string;
  /** The task's status. */
  status?: string;
  /** The task's name. */
  name?: string;
  /** The task's CPU count. */
  cpus?: number;
  /**
   * Set to true if Amazon Web Services HealthOmics found a matching entry in the run cache for this
   * task.
   */
  cacheHit?: boolean;
  /** The S3 URI of the cache location. */
  cacheS3Uri?: string;
  /** The task's memory use in gigabyes. */
  memory?: number;
  /** When the task was created. */
  creationTime?: Date;
  /** When the task started. */
  startTime?: Date;
  /** When the task stopped. */
  stopTime?: Date;
  /** The number of Graphics Processing Units (GPU) specified for the task. */
  gpus?: number;
  /** The instance type for a task. */
  instanceType?: string;
  /** The universally unique identifier (UUID) for the workflow task. */
  uuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskListItemSchema: Schema<TaskListItem> = s.object<TaskListItem>(
  {
    taskId: s.optional(s.string()),
    status: s.optional(s.string()),
    name: s.optional(s.string()),
    cpus: s.optional(s.int()),
    cacheHit: s.optional(s.boolean()),
    cacheS3Uri: s.optional(s.string()),
    memory: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    stopTime: s.optional(s.dateTime()),
    gpus: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    uuid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
