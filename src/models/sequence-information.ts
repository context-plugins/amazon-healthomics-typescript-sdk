import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceInformation = {
  /** The sequence's total read count. */
  totalReadCount?: number;
  /** The sequence's total base count. */
  totalBaseCount?: number;
  /** Where the sequence originated. */
  generatedFrom?: string;
  /** The sequence's alignment setting. */
  alignment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceInformationSchema: Schema<SequenceInformation> = s.object<SequenceInformation>(
  {
    totalReadCount: s.optional(s.int()),
    totalBaseCount: s.optional(s.int()),
    generatedFrom: s.optional(s.string()),
    alignment: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
