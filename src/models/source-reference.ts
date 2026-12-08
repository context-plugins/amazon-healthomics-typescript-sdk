import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceReference = {
  /** The type of source reference, such as branch, tag, or commit. */
  type: string;
  /** The value of the source reference, such as the branch name, tag name, or commit ID. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceReferenceSchema: Schema<SourceReference> = s.object<SourceReference>(
  {
    type: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
