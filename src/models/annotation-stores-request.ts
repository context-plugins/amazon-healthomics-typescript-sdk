import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listAnnotationStoresFilterSchema,
  type ListAnnotationStoresFilter,
} from "./list-annotation-stores-filter.js";

export type AnnotationStoresRequest = {
  /** IDs of stores to list. */
  ids?: string[];
  filter?: ListAnnotationStoresFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoresRequestSchema: Schema<AnnotationStoresRequest> =
  s.object<AnnotationStoresRequest>(
    {
      ids: s.optional(s.array(s.string())),
      filter: s.optional(s.lazy(() => listAnnotationStoresFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
