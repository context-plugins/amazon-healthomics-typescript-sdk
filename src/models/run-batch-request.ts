import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchRunSettingsSchema, type BatchRunSettings } from "./batch-run-settings.js";
import { defaultRunSettingSchema, type DefaultRunSetting } from "./default-run-setting.js";

export type RunBatchRequest = {
  /** An optional user-friendly name for the run batch. */
  batchName?: string;
  /**
   * A client token used to deduplicate retry requests and prevent duplicate batches from being
   * created.
   */
  requestId: string;
  /**
   * Amazon Web Services tags to associate with the batch resource. These tags are not inherited by
   * individual runs. To tag individual runs, use defaultRunSetting.runTags.
   */
  tags?: Record<string, string>;
  defaultRunSetting: DefaultRunSetting;
  /** Exactly one member is set. */
  batchRunSettings: BatchRunSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runBatchRequestSchema: Schema<RunBatchRequest> = s.object<RunBatchRequest>(
  {
    batchName: s.optional(s.string()),
    requestId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    defaultRunSetting: defaultRunSettingSchema,
    batchRunSettings: batchRunSettingsSchema,
  },
  { additionalProperties: s.json() },
);
