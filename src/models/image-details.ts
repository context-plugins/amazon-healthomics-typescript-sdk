import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageDetails = {
  /** The URI of the container image. */
  image?: string;
  /**
   * The container image digest. If the image URI was transformed, this will be the digest of the
   * container image referenced by the transformed URI.
   */
  imageDigest?: string;
  /**
   * URI of the source registry. If the URI is from a third-party registry, Amazon Web Services
   * HealthOmics transforms the URI to the corresponding ECR path, using the pull-through cache
   * mapping rules.
   */
  sourceImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageDetailsSchema: Schema<ImageDetails> = s.object<ImageDetails>(
  {
    image: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
    sourceImage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
