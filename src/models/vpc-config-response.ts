import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfigResponse = {
  /** List of security group IDs. */
  securityGroupIds?: string[];
  /** List of subnet IDs. */
  subnetIds?: string[];
  /** VPC ID computed from the provided subnet IDs. */
  vpcId?: string;
  /**
   * The Amazon Web Services account ID of the cross-account VPC owner for RAM-shared VPC
   * configurations.
   */
  vpcOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigResponseSchema: Schema<VpcConfigResponse> = s.object<VpcConfigResponse>(
  {
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.optional(s.array(s.string())),
    vpcId: s.optional(s.string()),
    vpcOwnerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
