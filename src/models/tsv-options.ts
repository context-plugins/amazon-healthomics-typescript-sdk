import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readOptionsSchema, type ReadOptions } from "./read-options.js";

export type TsvOptions = {
  readOptions?: ReadOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tsvOptionsSchema: Schema<TsvOptions> = s.object<TsvOptions>(
  {
    readOptions: s.optional(s.lazy(() => readOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
