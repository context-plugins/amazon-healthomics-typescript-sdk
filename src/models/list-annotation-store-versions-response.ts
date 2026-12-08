import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  annotationStoreVersionItemSchema,
  type AnnotationStoreVersionItem,
} from "./annotation-store-version-item.js";

export type ListAnnotationStoreVersionsResponse = {
  /** Lists all versions of an annotation store. */
  annotationStoreVersions?: AnnotationStoreVersionItem[];
  /**
   * Specifies the pagination token from a previous request to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationStoreVersionsResponseSchema: Schema<ListAnnotationStoreVersionsResponse> =
  s.object<ListAnnotationStoreVersionsResponse>(
    {
      annotationStoreVersions: s.optional(s.array(s.lazy(() => annotationStoreVersionItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
