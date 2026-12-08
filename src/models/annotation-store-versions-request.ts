import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listAnnotationStoreVersionsFilterSchema,
  type ListAnnotationStoreVersionsFilter,
} from "./list-annotation-store-versions-filter.js";

export type AnnotationStoreVersionsRequest = {
  filter?: ListAnnotationStoreVersionsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreVersionsRequestSchema: Schema<AnnotationStoreVersionsRequest> =
  s.object<AnnotationStoreVersionsRequest>(
    {
      filter: s.optional(s.lazy(() => listAnnotationStoreVersionsFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
