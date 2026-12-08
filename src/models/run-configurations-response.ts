import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigResponseSchema, type VpcConfigResponse } from "./vpc-config-response.js";

export type RunConfigurationsResponse = {
  vpcConfig?: VpcConfigResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runConfigurationsResponseSchema: Schema<RunConfigurationsResponse> =
  s.object<RunConfigurationsResponse>(
    {
      vpcConfig: s.optional(s.lazy(() => vpcConfigResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
