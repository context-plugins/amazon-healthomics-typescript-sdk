import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlineSettingSchema, type InlineSetting } from "./inline-setting.js";

/** Exactly one member is set. */
export type BatchRunSettings = {
  /**
   * A list of per-run configurations provided inline in the request. Each entry must include a
   * unique runSettingId. Supports up to 100 entries. For batches with more than 100 runs, use
   * s3UriSettings.
   */
  inlineSettings?: InlineSetting[];
  /**
   * An Amazon S3 URI pointing to a JSON file containing per-run configurations. The file must be a
   * JSON array in the same format as inlineSettings. Supports up to 100,000 run configurations. The
   * maximum file size is 6 GB. The IAM service role in roleArn must have read access to this S3
   * object. HealthOmics validates access to the file during the synchronous API call and records
   * the file's ETag. If the file is modified after submission, the batch fails.
   */
  s3UriSettings?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchRunSettingsSchema: Schema<BatchRunSettings> = s.object<BatchRunSettings>(
  {
    inlineSettings: s.optional(s.array(s.lazy(() => inlineSettingSchema))),
    s3UriSettings: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
