import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runConfigurationsSchema, type RunConfigurations } from "./run-configurations.js";

export type ConfigurationRequest = {
  /** User-friendly name for the configuration. */
  name: string;
  /** Optional description for the configuration. */
  description?: string;
  runConfigurations: RunConfigurations;
  /** Optional tags for the configuration. */
  tags?: Record<string, string>;
  /**
   * Optional request idempotency token. If not specified, a universally unique identifier (UUID)
   * will be automatically generated for the request.
   */
  requestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationRequestSchema: Schema<ConfigurationRequest> = s.object<ConfigurationRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    runConfigurations: runConfigurationsSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    requestId: s.string(),
  },
  { additionalProperties: s.json() },
);
