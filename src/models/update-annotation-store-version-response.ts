import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAnnotationStoreVersionResponse = {
  /** The annotation store ID. */
  storeId: string;
  /** The annotation store version ID. */
  id: string;
  /** The status of an annotation store version. */
  status: string;
  /** The name of an annotation store. */
  name: string;
  /** The name of an annotation store version. */
  versionName: string;
  /** The description of an annotation store version. */
  description: string;
  /** The time stamp for when an annotation store version was created. */
  creationTime: Date;
  /** The time stamp for when an annotation store version was updated. */
  updateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnnotationStoreVersionResponseSchema: Schema<UpdateAnnotationStoreVersionResponse> =
  s.object<UpdateAnnotationStoreVersionResponse>(
    {
      storeId: s.string(),
      id: s.string(),
      status: s.string(),
      name: s.string(),
      versionName: s.string(),
      description: s.string(),
      creationTime: s.dateTime(),
      updateTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
