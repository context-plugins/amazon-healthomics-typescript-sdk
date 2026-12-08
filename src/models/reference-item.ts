import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ReferenceItem = {
  /** The reference's ARN. */
  referenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceItemSchema: Schema<ReferenceItem> = s.object<ReferenceItem>(
  {
    referenceArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
