import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnotationStoreRequestUpdateAnnotationStore = {
  /** A description for the store. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreRequestUpdateAnnotationStoreSchema: Schema<AnnotationStoreRequestUpdateAnnotationStore> =
  s.object<AnnotationStoreRequestUpdateAnnotationStore>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
