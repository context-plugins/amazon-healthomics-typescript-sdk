import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistryMapping = {
  /** The URI of the upstream registry. */
  upstreamRegistryUrl: string;
  /** The repository prefix to use in the ECR private repository. */
  ecrRepositoryPrefix: string;
  /** The repository prefix of the corresponding repository in the upstream registry. */
  upstreamRepositoryPrefix?: string;
  /** Account ID of the account that owns the upstream container image. */
  ecrAccountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that holds the
   * credentials for the upstream registry. You must specify this value when Amazon Elastic
   * Container Registry (Amazon ECR) doesn't support pull through cache for the upstream registry.
   * HealthOmics supports only some of these registries. The workflow role must have permission to
   * call the secretsmanager:GetSecretValue operation on the secret. For more information about the
   * supported registries, see Container images in the Amazon Web Services HealthOmics User Guide.
   */
  credentialArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryMappingSchema: Schema<RegistryMapping> = s.object<RegistryMapping>(
  {
    upstreamRegistryUrl: s.string(),
    ecrRepositoryPrefix: s.string(),
    upstreamRepositoryPrefix: s.optional(s.string()),
    ecrAccountId: s.optional(s.string()),
    credentialArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
