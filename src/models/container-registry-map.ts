import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageMappingSchema, type ImageMapping } from "./image-mapping.js";
import { registryMappingSchema, type RegistryMapping } from "./registry-mapping.js";

export type ContainerRegistryMap = {
  /**
   * The mappings between upstream container registries and repository prefixes in your Amazon
   * Elastic Container Registry (Amazon ECR) private registry. The list can include both pull
   * through cache mappings and mappings for registries that Amazon Web Services HealthOmics copies
   * images from.
   */
  registryMappings?: RegistryMapping[];
  /**
   * Image mappings specify path mappings between the ECR private repository and their corresponding
   * external repositories.
   */
  imageMappings?: ImageMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRegistryMapSchema: Schema<ContainerRegistryMap> = s.object<ContainerRegistryMap>(
  {
    registryMappings: s.optional(s.array(s.lazy(() => registryMappingSchema))),
    imageMappings: s.optional(s.array(s.lazy(() => imageMappingSchema))),
  },
  { additionalProperties: s.json() },
);
