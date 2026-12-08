import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationListItem = {
  /** Unique resource identifier for the configuration. */
  arn?: string;
  /** User-friendly name for the configuration. */
  name?: string;
  /** Description for the configuration. */
  description?: string;
  /** Current configuration status. */
  status?: string;
  /** Configuration creation timestamp. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationListItemSchema: Schema<ConfigurationListItem> = s.object<ConfigurationListItem>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
