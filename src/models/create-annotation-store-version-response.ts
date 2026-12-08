import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionOptionsSchema, type VersionOptions } from "./version-options.js";

export type CreateAnnotationStoreVersionResponse = {
  /** A generated ID for the annotation store */
  id: string;
  /** The name given to an annotation store version to distinguish it from other versions. */
  versionName: string;
  /** The ID for the annotation store from which new versions are being created. */
  storeId: string;
  /** Exactly one member is set. */
  versionOptions?: VersionOptions;
  /** The name given to an annotation store version to distinguish it from other versions. */
  name: string;
  /** The status of a annotation store version. */
  status: string;
  /** The time stamp for the creation of an annotation store version. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnnotationStoreVersionResponseSchema: Schema<CreateAnnotationStoreVersionResponse> =
  s.object<CreateAnnotationStoreVersionResponse>(
    {
      id: s.string(),
      versionName: s.string(),
      storeId: s.string(),
      versionOptions: s.optional(s.lazy(() => versionOptionsSchema)),
      name: s.string(),
      status: s.string(),
      creationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
