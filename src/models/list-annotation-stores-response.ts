import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { annotationStoreItemSchema, type AnnotationStoreItem } from "./annotation-store-item.js";

export type ListAnnotationStoresResponse = {
  /** A list of stores. */
  annotationStores?: AnnotationStoreItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnnotationStoresResponseSchema: Schema<ListAnnotationStoresResponse> =
  s.object<ListAnnotationStoresResponse>(
    {
      annotationStores: s.optional(s.array(s.lazy(() => annotationStoreItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
