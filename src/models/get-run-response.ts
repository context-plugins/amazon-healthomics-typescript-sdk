import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationDetailsSchema, type ConfigurationDetails } from "./configuration-details.js";
import { runLogLocationSchema, type RunLogLocation } from "./run-log-location.js";
import { vpcConfigResponseSchema, type VpcConfigResponse } from "./vpc-config-response.js";

export type GetRunResponse = {
  /** The run's ARN. */
  arn?: string;
  /** The run's ID. */
  id?: string;
  /** The run cache associated with the run. */
  cacheId?: string;
  /** The run cache behavior for the run. */
  cacheBehavior?: string;
  /**
   * The actual Nextflow engine version that Amazon Web Services HealthOmics used for the run. The
   * other workflow definition languages don't provide a value for this field.
   */
  engineVersion?: string;
  /** The run's status. */
  status?: string;
  /** The run's workflow ID. */
  workflowId?: string;
  /** The run's workflow type. */
  workflowType?: string;
  /** The run's ID. */
  runId?: string;
  /** The run's service role ARN. */
  roleArn?: string;
  /** The run's name. */
  name?: string;
  /** The run's group ID. */
  runGroupId?: string;
  /** The run's batch ID. */
  batchId?: string;
  /** The run's priority. */
  priority?: number;
  /** The run's definition. */
  definition?: string;
  /** The run's digest. */
  digest?: string;
  /** The run's parameters. */
  parameters?: Record<string, unknown>;
  /**
   * The run's storage capacity in gibibytes. For dynamic storage, after the run has completed, this
   * value is the maximum amount of storage used during the run.
   */
  storageCapacity?: number;
  /** The run's output URI. */
  outputUri?: string;
  /** The run's log level. */
  logLevel?: string;
  /** The run's resource digests. */
  resourceDigests?: Record<string, string>;
  /** Who started the run. */
  startedBy?: string;
  /** When the run was created. */
  creationTime?: Date;
  /** When the run started. */
  startTime?: Date;
  /** The run's stop time. */
  stopTime?: Date;
  /** The run's status message. */
  statusMessage?: string;
  /** The run's tags. */
  tags?: Record<string, string>;
  /** The computational accelerator used to run the workflow. */
  accelerators?: string;
  /** The run's retention mode. */
  retentionMode?: string;
  /** The reason a run has failed. */
  failureReason?: string;
  logLocation?: RunLogLocation;
  /** The universally unique identifier for a run. */
  uuid?: string;
  /** The destination for workflow outputs. */
  runOutputUri?: string;
  /** The run's storage type. */
  storageType?: string;
  /** The ID of the workflow owner. */
  workflowOwnerId?: string;
  /** The workflow version name. */
  workflowVersionName?: string;
  /** The universally unique identifier (UUID) value for the workflow. */
  workflowUuid?: string;
  /** Configuration for run networking behavior. If absent, this will default to RESTRICTED. */
  networkingMode?: string;
  /**
   * Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If absent, this
   * will default to SHARED. This configuration is applicable only for CPU tasks. For tasks using
   * GPUs, scratch storage is always LOCAL.
   */
  scratchStorageMode?: string;
  configuration?: ConfigurationDetails;
  vpcConfig?: VpcConfigResponse;
  /** The engine-specific settings for the workflow run. */
  engineSettings?: Record<string, unknown>;
  /** Inline policy json for scoping down permissions via a session policy on the IAM role. */
  sessionPolicy?: string;
  /**
   * The service returns the value that the StartRun request specified for outputUriPrefixMode. The
   * service returns SERVICE_DEFINED if the request did not specify a value.
   */
  outputUriPrefixMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunResponseSchema: Schema<GetRunResponse> = s.object<GetRunResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    cacheId: s.optional(s.string()),
    cacheBehavior: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    status: s.optional(s.string()),
    workflowId: s.optional(s.string()),
    workflowType: s.optional(s.string()),
    runId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    name: s.optional(s.string()),
    runGroupId: s.optional(s.string()),
    batchId: s.optional(s.string()),
    priority: s.optional(s.int()),
    definition: s.optional(s.string()),
    digest: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    storageCapacity: s.optional(s.int()),
    outputUri: s.optional(s.string()),
    logLevel: s.optional(s.string()),
    resourceDigests: s.optional(s.record(s.string(), s.string())),
    startedBy: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    stopTime: s.optional(s.dateTime()),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    accelerators: s.optional(s.string()),
    retentionMode: s.optional(s.string()),
    failureReason: s.optional(s.string()),
    logLocation: s.optional(s.lazy(() => runLogLocationSchema)),
    uuid: s.optional(s.string()),
    runOutputUri: s.optional(s.string()),
    storageType: s.optional(s.string()),
    workflowOwnerId: s.optional(s.string()),
    workflowVersionName: s.optional(s.string()),
    workflowUuid: s.optional(s.string()),
    networkingMode: s.optional(s.string()),
    scratchStorageMode: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => configurationDetailsSchema)),
    vpcConfig: s.optional(s.lazy(() => vpcConfigResponseSchema)),
    engineSettings: s.optional(s.record(s.string(), s.unknown())),
    sessionPolicy: s.optional(s.string()),
    outputUriPrefixMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
