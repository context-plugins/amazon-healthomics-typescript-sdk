import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type RunConfigurations = {
  vpcConfig?: VpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runConfigurationsSchema: Schema<RunConfigurations> = s.object<RunConfigurations>(
  {
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
  },
  { additionalProperties: s.json() },
);
