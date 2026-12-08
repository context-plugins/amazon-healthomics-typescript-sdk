import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultRunSetting = {
  /** The identifier of the workflow to run. */
  workflowId: string;
  /**
   * The type of the originating workflow. Batch runs are not supported with READY2RUN workflows.
   */
  workflowType?: string;
  /**
   * The IAM role ARN that grants HealthOmics permissions to access required Amazon Web Services
   * resources such as Amazon S3 and CloudWatch. The role must have the same permissions required
   * for individual StartRun calls.
   */
  roleArn: string;
  /** An optional user-friendly name applied to each workflow run. Can be overridden per run. */
  name?: string;
  /** The identifier of the run cache to associate with the runs. */
  cacheId?: string;
  /** The cache behavior for the runs. Requires cacheId to be set. */
  cacheBehavior?: string;
  /** The ID of the run group to contain all workflow runs in the batch. */
  runGroupId?: string;
  /**
   * An integer priority for the workflow runs. Higher values correspond to higher priority. A value
   * of 0 corresponds to the lowest priority. Can be overridden per run.
   */
  priority?: number;
  /**
   * Workflow parameter names and values shared across all runs. Merged with per-run parameters;
   * run-specific values take precedence when keys overlap. Can be overridden per run.
   */
  parameters?: Record<string, unknown>;
  /**
   * The filesystem size in gibibytes (GiB) provisioned for each workflow run and shared by all
   * tasks in that run. Defaults to 1200 GiB if not specified.
   */
  storageCapacity?: number;
  /**
   * The destination S3 URI for workflow outputs. Must begin with s3://. The roleArn must grant
   * write permissions to this bucket. Can be overridden per run.
   */
  outputUri?: string;
  /** The verbosity level for CloudWatch Logs emitted during each run. */
  logLevel?: string;
  /**
   * Amazon Web Services tags to associate with each workflow run. Merged with per-run runTags;
   * run-specific values take precedence when keys overlap.
   */
  runTags?: Record<string, string>;
  /** The retention behavior for runs after completion. */
  retentionMode?: string;
  /** The storage type for the workflow runs. */
  storageType?: string;
  /**
   * The Amazon Web Services account ID of the workflow owner, used for cross-account workflow
   * sharing.
   */
  workflowOwnerId?: string;
  /**
   * The expected Amazon Web Services account ID of the owner of the output S3 bucket. Can be
   * overridden per run.
   */
  outputBucketOwnerId?: string;
  /** The version name of the specified workflow. */
  workflowVersionName?: string;
  /**
   * Optional configuration for run networking behavior. If not specified, this will default to
   * RESTRICTED.
   */
  networkingMode?: string;
  /** Optional configuration name to use for the workflow run. */
  configurationName?: string;
  /**
   * Optional inline policy json for scoping down permissions via a session policy on the IAM role
   * provided in the roleArn parameter.
   */
  sessionPolicy?: string;
  /**
   * Engine-specific settings for the workflow run. Use this field to specify configuration options
   * that are specific to the workflow engine (for example, Nextflow profiles).
   */
  engineSettings?: Record<string, unknown>;
  /**
   * Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If not
   * specified, this will default to SHARED. This configuration is applicable only for CPU tasks.
   * For tasks using GPUs, scratch storage is always LOCAL.
   */
  scratchStorageMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultRunSettingSchema: Schema<DefaultRunSetting> = s.object<DefaultRunSetting>(
  {
    workflowId: s.string(),
    workflowType: s.optional(s.string()),
    roleArn: s.string(),
    name: s.optional(s.string()),
    cacheId: s.optional(s.string()),
    cacheBehavior: s.optional(s.string()),
    runGroupId: s.optional(s.string()),
    priority: s.optional(s.int()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    storageCapacity: s.optional(s.int()),
    outputUri: s.optional(s.string()),
    logLevel: s.optional(s.string()),
    runTags: s.optional(s.record(s.string(), s.string())),
    retentionMode: s.optional(s.string()),
    storageType: s.optional(s.string()),
    workflowOwnerId: s.optional(s.string()),
    outputBucketOwnerId: s.optional(s.string()),
    workflowVersionName: s.optional(s.string()),
    networkingMode: s.optional(s.string()),
    configurationName: s.optional(s.string()),
    sessionPolicy: s.optional(s.string()),
    engineSettings: s.optional(s.record(s.string(), s.unknown())),
    scratchStorageMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
