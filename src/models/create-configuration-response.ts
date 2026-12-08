import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  runConfigurationsResponseSchema,
  type RunConfigurationsResponse,
} from "./run-configurations-response.js";

export type CreateConfigurationResponse = {
  /** Unique resource identifier for the configuration. */
  arn?: string;
  /** Unique identifier for the configuration. */
  uuid?: string;
  /** User-friendly name for the configuration. */
  name?: string;
  /** Description for the configuration. */
  description?: string;
  runConfigurations?: RunConfigurationsResponse;
  /** Current configuration status. */
  status?: string;
  /** Configuration creation timestamp. */
  creationTime?: Date;
  /** Tags for the configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConfigurationResponseSchema: Schema<CreateConfigurationResponse> =
  s.object<CreateConfigurationResponse>(
    {
      arn: s.optional(s.string()),
      uuid: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      runConfigurations: s.optional(s.lazy(() => runConfigurationsResponseSchema)),
      status: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
