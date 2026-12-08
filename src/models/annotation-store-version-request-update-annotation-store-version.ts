import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnotationStoreVersionRequestUpdateAnnotationStoreVersion = {
  /** The description of an annotation store. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreVersionRequestUpdateAnnotationStoreVersionSchema: Schema<AnnotationStoreVersionRequestUpdateAnnotationStoreVersion> =
  s.object<AnnotationStoreVersionRequestUpdateAnnotationStoreVersion>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
