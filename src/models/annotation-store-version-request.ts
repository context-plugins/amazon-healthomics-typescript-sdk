import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionOptionsSchema, type VersionOptions } from "./version-options.js";

export type AnnotationStoreVersionRequest = {
  /** The name given to an annotation store version to distinguish it from other versions. */
  versionName: string;
  /** The description of an annotation store version. */
  description?: string;
  /** Exactly one member is set. */
  versionOptions?: VersionOptions;
  /** Any tags added to annotation store version. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreVersionRequestSchema: Schema<AnnotationStoreVersionRequest> =
  s.object<AnnotationStoreVersionRequest>(
    {
      versionName: s.string(),
      description: s.optional(s.string()),
      versionOptions: s.optional(s.lazy(() => versionOptionsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
