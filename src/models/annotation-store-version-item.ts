import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnnotationStoreVersionItem = {
  /** The store ID for an annotation store version. */
  storeId: string;
  /** The annotation store version ID. */
  id: string;
  /** The status of an annotation store version. */
  status: string;
  /** The Arn for an annotation store version. */
  versionArn: string;
  /** A name given to an annotation store version to distinguish it from others. */
  name: string;
  /** The name of an annotation store version. */
  versionName: string;
  /** The description of an annotation store version. */
  description: string;
  /** The time stamp for when an annotation store version was created. */
  creationTime: Date;
  /** The time stamp for when an annotation store version was updated. */
  updateTime: Date;
  /** The status of an annotation store version. */
  statusMessage: string;
  /** The size of an annotation store version in Bytes. */
  versionSizeBytes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreVersionItemSchema: Schema<AnnotationStoreVersionItem> =
  s.object<AnnotationStoreVersionItem>(
    {
      storeId: s.string(),
      id: s.string(),
      status: s.string(),
      versionArn: s.string(),
      name: s.string(),
      versionName: s.string(),
      description: s.string(),
      creationTime: s.dateTime(),
      updateTime: s.dateTime(),
      statusMessage: s.string(),
      versionSizeBytes: s.int(),
    },
    { additionalProperties: s.json() },
  );
