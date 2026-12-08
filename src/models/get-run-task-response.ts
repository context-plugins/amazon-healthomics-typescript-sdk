import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageDetailsSchema, type ImageDetails } from "./image-details.js";

export type GetRunTaskResponse = {
  /** The task's ID. */
  taskId?: string;
  /** The task's status. */
  status?: string;
  /** The task's name. */
  name?: string;
  /** The task's CPU usage. */
  cpus?: number;
  /**
   * Set to true if Amazon Web Services HealthOmics found a matching entry in the run cache for this
   * task.
   */
  cacheHit?: boolean;
  /** The S3 URI of the cache location. */
  cacheS3Uri?: string;
  /** The task's memory use in gigabytes. */
  memory?: number;
  /** When the task was created. */
  creationTime?: Date;
  /** The task's start time. */
  startTime?: Date;
  /** The task's stop time. */
  stopTime?: Date;
  /** The task's status message. */
  statusMessage?: string;
  /** The task's log stream. */
  logStream?: string;
  /** The number of Graphics Processing Units (GPU) specified in the task. */
  gpus?: number;
  /** The instance type for a task. */
  instanceType?: string;
  /** The reason a task has failed. */
  failureReason?: string;
  imageDetails?: ImageDetails;
  /** The universally unique identifier (UUID) for the workflow task. */
  uuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunTaskResponseSchema: Schema<GetRunTaskResponse> = s.object<GetRunTaskResponse>(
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
    statusMessage: s.optional(s.string()),
    logStream: s.optional(s.string()),
    gpus: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    failureReason: s.optional(s.string()),
    imageDetails: s.optional(s.lazy(() => imageDetailsSchema)),
    uuid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
