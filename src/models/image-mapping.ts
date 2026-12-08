import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageMapping = {
  /** Specifies the URI of the source image in the upstream registry. */
  sourceImage?: string;
  /** Specifies the URI of the corresponding image in the private ECR registry. */
  destinationImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageMappingSchema: Schema<ImageMapping> = s.object<ImageMapping>(
  {
    sourceImage: s.optional(s.string()),
    destinationImage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
