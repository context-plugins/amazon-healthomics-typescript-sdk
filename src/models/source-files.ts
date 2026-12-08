import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceFiles = {
  /** The location of the first file in Amazon S3. */
  source1: string;
  /** The location of the second file in Amazon S3. */
  source2?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceFilesSchema: Schema<SourceFiles> = s.object<SourceFiles>(
  {
    source1: s.string(),
    source2: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
