import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionDeleteErrorSchema, type VersionDeleteError } from "./version-delete-error.js";

export type DeleteAnnotationStoreVersionsResponse = {
  /** Any errors that occur when attempting to delete an annotation store version. */
  errors?: VersionDeleteError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAnnotationStoreVersionsResponseSchema: Schema<DeleteAnnotationStoreVersionsResponse> =
  s.object<DeleteAnnotationStoreVersionsResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => versionDeleteErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
