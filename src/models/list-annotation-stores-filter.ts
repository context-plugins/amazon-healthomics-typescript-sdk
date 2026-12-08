import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAnnotationStoresFilter = {
  /** A status to filter on. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationStoresFilterSchema: Schema<ListAnnotationStoresFilter> =
  s.object<ListAnnotationStoresFilter>(
    {
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
