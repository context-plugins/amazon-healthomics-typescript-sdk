import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionOptionsSchema, type VersionOptions } from "./version-options.js";

export type GetAnnotationStoreVersionResponse = {
  /** The store ID for annotation store version. */
  storeId: string;
  /** The annotation store version ID. */
  id: string;
  /** The status of an annotation store version. */
  status: string;
  /** The Arn for the annotation store. */
  versionArn: string;
  /** The name of the annotation store. */
  name: string;
  /** The name given to an annotation store version to distinguish it from others. */
  versionName: string;
  /** The description for an annotation store version. */
  description: string;
  /** The time stamp for when an annotation store version was created. */
  creationTime: Date;
  /** The time stamp for when an annotation store version was updated. */
  updateTime: Date;
  /** Any tags associated with an annotation store version. */
  tags: Record<string, string>;
  /** Exactly one member is set. */
  versionOptions?: VersionOptions;
  /** The status of an annotation store version. */
  statusMessage: string;
  /** The size of the annotation store version in Bytes. */
  versionSizeBytes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnnotationStoreVersionResponseSchema: Schema<GetAnnotationStoreVersionResponse> =
  s.object<GetAnnotationStoreVersionResponse>(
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
      tags: s.record(s.string(), s.string()),
      versionOptions: s.optional(s.lazy(() => versionOptionsSchema)),
      statusMessage: s.string(),
      versionSizeBytes: s.int(),
    },
    { additionalProperties: s.json() },
  );
