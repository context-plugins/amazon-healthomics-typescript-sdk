import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAnnotationStoreVersionsFilter = {
  /** The status of an annotation store version. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationStoreVersionsFilterSchema: Schema<ListAnnotationStoreVersionsFilter> =
  s.object<ListAnnotationStoreVersionsFilter>(
    {
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
