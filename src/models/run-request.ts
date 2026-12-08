import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunRequest = {
  /** The run's workflow ID. The workflowId is not the UUID. */
  workflowId?: string;
  /**
   * The run's workflow type. The workflowType must be specified if you are running a READY2RUN
   * workflow. If you are running a PRIVATE workflow (default), you do not need to include the
   * workflow type.
   */
  workflowType?: string;
  /** The ID of a run to duplicate. */
  runId?: string;
  /**
   * A service role for the run. The roleArn requires access to Amazon Web Services HealthOmics, S3,
   * Cloudwatch logs, and EC2. An example roleArn is
   * arn:aws:iam::123456789012:role/omics-service-role-serviceRole-W8O1XMPL7QZ. In this example, the
   * Amazon Web Services account ID is 123456789012 and the role name is
   * omics-service-role-serviceRole-W8O1XMPL7QZ.
   */
  roleArn: string;
  /**
   * A name for the run. This is recommended to view and organize runs in the Amazon Web Services
   * HealthOmics console and CloudWatch logs.
   */
  name?: string;
  /**
   * Identifier of the cache associated with this run. If you don't specify a cache ID, no task
   * outputs are cached for this run.
   */
  cacheId?: string;
  /**
   * The cache behavior for the run. You specify this value if you want to override the default
   * behavior for the cache. You had set the default value when you created the cache. For more
   * information, see Run cache behavior in the Amazon Web Services HealthOmics User Guide.
   */
  cacheBehavior?: string;
  /**
   * The run's group ID. Use a run group to cap the compute resources (and number of concurrent
   * runs) for the runs that you add to the run group.
   */
  runGroupId?: string;
  /**
   * Use the run priority (highest: 1) to establish the order of runs in a run group when you start
   * a run. If multiple runs share the same priority, the run that was initiated first will have the
   * higher priority. Runs that do not belong to a run group can be assigned a priority. The
   * priorities of these runs are ranked among other runs that are not in a run group. For more
   * information, see Run priority in the Amazon Web Services HealthOmics User Guide.
   */
  priority?: number;
  /**
   * Parameters for the run. The run needs all required parameters and can include optional
   * parameters. The run cannot include any parameters that are not defined in the parameter
   * template. To retrieve parameters from the run, use the GetRun API operation.
   */
  parameters?: Record<string, unknown>;
  /**
   * The STATIC storage capacity (in gibibytes, GiB) for this run. The default run storage capacity
   * is 1200 GiB. If your requested storage capacity is unavailable, the system rounds up the value
   * to the nearest 1200 GiB multiple. If the requested storage capacity is still unavailable, the
   * system rounds up the value to the nearest 2400 GiB multiple. This field is not required if the
   * storage type is DYNAMIC (the system ignores any value that you enter).
   */
  storageCapacity?: number;
  /**
   * An output S3 URI for the run. The S3 bucket must be in the same region as the workflow. The
   * role ARN must have permission to write to this S3 bucket.
   */
  outputUri: string;
  /** A log level for the run. */
  logLevel?: string;
  /**
   * Tags for the run. You can add up to 50 tags per run. For more information, see Adding a tag in
   * the Amazon Web Services HealthOmics User Guide.
   */
  tags?: Record<string, string>;
  /** An idempotency token used to dedupe retry requests so that duplicate runs are not created. */
  requestId: string;
  /**
   * The retention mode for the run. The default value is RETAIN. Amazon Web Services HealthOmics
   * stores a fixed number of runs that are available to the console and API. In the default mode
   * (RETAIN), you need to remove runs manually when the number of run exceeds the maximum. If you
   * set the retention mode to REMOVE, Amazon Web Services HealthOmics automatically removes runs
   * (that have mode set to REMOVE) when the number of run exceeds the maximum. All run logs are
   * available in CloudWatch logs, if you need information about a run that is no longer available
   * to the API. For more information about re
   */
  retentionMode?: string;
  /**
   * The storage type for the run. If you set the storage type to DYNAMIC, Amazon Web Services
   * HealthOmics dynamically scales the storage up or down, based on file system utilization. By
   * default, the run uses STATIC storage type, which allocates a fixed amount of storage. For more
   * information about DYNAMIC and STATIC storage, see Run storage types in the Amazon Web Services
   * HealthOmics User Guide.
   */
  storageType?: string;
  /**
   * The 12-digit account ID of the workflow owner that is used for running a shared workflow. The
   * workflow owner ID can be retrieved using the GetShare API operation. If you are the workflow
   * owner, you do not need to include this ID.
   */
  workflowOwnerId?: string;
  /**
   * The name of the workflow version. Use workflow versions to track and organize changes to the
   * workflow. If your workflow has multiple versions, the run uses the default version unless you
   * specify a version name. To learn more, see Workflow versioning in the Amazon Web Services
   * HealthOmics User Guide.
   */
  workflowVersionName?: string;
  /**
   * Optional configuration for run networking behavior. If not specified, this will default to
   * RESTRICTED.
   */
  networkingMode?: string;
  /**
   * Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If not
   * specified, this will default to SHARED. This configuration is applicable only for CPU tasks.
   * For tasks using GPUs, scratch storage is always LOCAL.
   */
  scratchStorageMode?: string;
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
   * You can control the path prefixes that the service adds beneath outputUri. If you don't specify
   * a value, the service uses SERVICE_DEFINED, which adds a run-specific prefix.
   */
  outputUriPrefixMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runRequestSchema: Schema<RunRequest> = s.object<RunRequest>(
  {
    workflowId: s.optional(s.string()),
    workflowType: s.optional(s.string()),
    runId: s.optional(s.string()),
    roleArn: s.string(),
    name: s.optional(s.string()),
    cacheId: s.optional(s.string()),
    cacheBehavior: s.optional(s.string()),
    runGroupId: s.optional(s.string()),
    priority: s.optional(s.int()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    storageCapacity: s.optional(s.int()),
    outputUri: s.string(),
    logLevel: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    requestId: s.string(),
    retentionMode: s.optional(s.string()),
    storageType: s.optional(s.string()),
    workflowOwnerId: s.optional(s.string()),
    workflowVersionName: s.optional(s.string()),
    networkingMode: s.optional(s.string()),
    scratchStorageMode: s.optional(s.string()),
    configurationName: s.optional(s.string()),
    sessionPolicy: s.optional(s.string()),
    engineSettings: s.optional(s.record(s.string(), s.unknown())),
    outputUriPrefixMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
