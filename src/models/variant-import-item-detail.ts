import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VariantImportItemDetail = {
  /** The source file's location in Amazon S3. */
  source: string;
  /** The item's job status. */
  jobStatus: string;
  /** A message that provides additional context about a job */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantImportItemDetailSchema: Schema<VariantImportItemDetail> =
  s.object<VariantImportItemDetail>(
    {
      source: s.string(),
      jobStatus: s.string(),
      statusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
