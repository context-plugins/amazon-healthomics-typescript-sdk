import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationDetails = {
  /** User-friendly name for the configuration. */
  name?: string;
  /** Unique resource identifier for the configuration. */
  arn?: string;
  /** Unique identifier for the configuration. */
  uuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationDetailsSchema: Schema<ConfigurationDetails> = s.object<ConfigurationDetails>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    uuid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
