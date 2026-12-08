import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TsvVersionOptions = {
  /** The store version's annotation type. */
  annotationType?: string;
  /** The annotation store version's header key to column name mapping. */
  formatToHeader?: Record<string, string>;
  /** The TSV schema for an annotation store version. */
  schema?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tsvVersionOptionsSchema: Schema<TsvVersionOptions> = s.object<TsvVersionOptions>(
  {
    annotationType: s.optional(s.string()),
    formatToHeader: s.optional(s.record(s.string(), s.string())),
    schema: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
