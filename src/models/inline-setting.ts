import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InlineSetting = {
  /**
   * A customer-provided unique identifier for this run configuration within the batch. After
   * submission, use ListRunsInBatch to map each runSettingId to the HealthOmics-generated runId.
   */
  runSettingId: string;
  /** An optional user-friendly name for this run. */
  name?: string;
  /** Override the destination S3 URI for this run's outputs. */
  outputUri?: string;
  /** Override the priority for this run. */
  priority?: number;
  /**
   * Per-run workflow parameters. Merged with defaultRunSetting.parameters; values in this object
   * take precedence when keys overlap.
   */
  parameters?: Record<string, unknown>;
  /**
   * The expected Amazon Web Services account ID of the owner of the output S3 bucket for this run.
   */
  outputBucketOwnerId?: string;
  /**
   * Per-run Amazon Web Services tags. Merged with defaultRunSetting.runTags; values in this object
   * take precedence when keys overlap.
   */
  runTags?: Record<string, string>;
  /**
   * Per-run engine-specific settings. Use this field to specify configuration options that are
   * specific to the workflow engine (for example, Nextflow profiles). Overrides
   * defaultRunSetting.engineSettings for this run.
   */
  engineSettings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineSettingSchema: Schema<InlineSetting> = s.object<InlineSetting>(
  {
    runSettingId: s.string(),
    name: s.optional(s.string()),
    outputUri: s.optional(s.string()),
    priority: s.optional(s.int()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    outputBucketOwnerId: s.optional(s.string()),
    runTags: s.optional(s.record(s.string(), s.string())),
    engineSettings: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
