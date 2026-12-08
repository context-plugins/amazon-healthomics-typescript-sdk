import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnotationImportItemSource = {
  /** The source file's location in Amazon S3. */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationImportItemSourceSchema: Schema<AnnotationImportItemSource> =
  s.object<AnnotationImportItemSource>(
    {
      source: s.string(),
    },
    { additionalProperties: s.json() },
  );
