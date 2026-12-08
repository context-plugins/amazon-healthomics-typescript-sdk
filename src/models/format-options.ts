import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tsvOptionsSchema, type TsvOptions } from "./tsv-options.js";
import { vcfOptionsSchema, type VcfOptions } from "./vcf-options.js";

/** Exactly one member is set. */
export type FormatOptions = {
  tsvOptions?: TsvOptions;
  vcfOptions?: VcfOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formatOptionsSchema: Schema<FormatOptions> = s.object<FormatOptions>(
  {
    tsvOptions: s.optional(s.lazy(() => tsvOptionsSchema)),
    vcfOptions: s.optional(s.lazy(() => vcfOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
