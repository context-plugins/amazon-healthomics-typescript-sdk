import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfig = {
  /** List of security group IDs. Maximum of 5 security groups allowed. */
  securityGroupIds?: string[];
  /** List of subnet IDs. Maximum of 16 subnets allowed. */
  subnetIds?: string[];
  /**
   * The Amazon Web Services account ID of the cross-account VPC owner for RAM-shared VPC
   * configurations.
   */
  vpcOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigSchema: Schema<VpcConfig> = s.object<VpcConfig>(
  {
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.optional(s.array(s.string())),
    vpcOwnerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
