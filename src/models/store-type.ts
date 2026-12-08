import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of store associated with the access point. */
export const StoreType = {
  SequenceStore: "SEQUENCE_STORE",
  ReferenceStore: "REFERENCE_STORE",
} as const;
export type StoreType = (typeof StoreType)[keyof typeof StoreType] | (string & {});

export const storeTypeSchema: EnumSchema<StoreType> = s.enumOf<StoreType>(StoreType);
