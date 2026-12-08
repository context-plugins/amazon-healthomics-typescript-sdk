import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VariantImportItemSource = {
  /** The source file's location in Amazon S3. */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantImportItemSourceSchema: Schema<VariantImportItemSource> =
  s.object<VariantImportItemSource>(
    {
      source: s.string(),
    },
    { additionalProperties: s.json() },
  );
