import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnotationImportItemDetail = {
  /** The source file's location in Amazon S3. */
  source: string;
  /** The item's job status. */
  jobStatus: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationImportItemDetailSchema: Schema<AnnotationImportItemDetail> =
  s.object<AnnotationImportItemDetail>(
    {
      source: s.string(),
      jobStatus: s.string(),
    },
    { additionalProperties: s.json() },
  );
