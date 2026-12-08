import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tsvStoreOptionsSchema, type TsvStoreOptions } from "./tsv-store-options.js";

/** Exactly one member is set. */
export type StoreOptions = {
  tsvStoreOptions?: TsvStoreOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storeOptionsSchema: Schema<StoreOptions> = s.object<StoreOptions>(
  {
    tsvStoreOptions: s.optional(s.lazy(() => tsvStoreOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
