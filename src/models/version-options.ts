import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tsvVersionOptionsSchema, type TsvVersionOptions } from "./tsv-version-options.js";

/** Exactly one member is set. */
export type VersionOptions = {
  tsvVersionOptions?: TsvVersionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionOptionsSchema: Schema<VersionOptions> = s.object<VersionOptions>(
  {
    tsvVersionOptions: s.optional(s.lazy(() => tsvVersionOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
