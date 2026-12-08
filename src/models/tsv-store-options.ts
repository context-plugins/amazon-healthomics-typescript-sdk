import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TsvStoreOptions = {
  /** The store's annotation type. */
  annotationType?: string;
  /** The store's header key to column name mapping. */
  formatToHeader?: Record<string, string>;
  /** The store's schema. */
  schema?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tsvStoreOptionsSchema: Schema<TsvStoreOptions> = s.object<TsvStoreOptions>(
  {
    annotationType: s.optional(s.string()),
    formatToHeader: s.optional(s.record(s.string(), s.string())),
    schema: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
