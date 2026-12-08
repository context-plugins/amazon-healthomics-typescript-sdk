import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadSetFilter = {
  /** A name to filter on. */
  name?: string;
  /** A status to filter on. */
  status?: string;
  /** A genome reference ARN to filter on. */
  referenceArn?: string;
  /** The filter's start date. */
  createdAfter?: string;
  /** The filter's end date. */
  createdBefore?: string;
  /** The read set source's sample ID. */
  sampleId?: string;
  /** The read set source's subject ID. */
  subjectId?: string;
  /** Where the source originated. */
  generatedFrom?: string;
  /** The creation type of the read set. */
  creationType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetFilterSchema: Schema<ReadSetFilter> = s.object<ReadSetFilter>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    referenceArn: s.optional(s.string()),
    createdAfter: s.optional(s.string()),
    createdBefore: s.optional(s.string()),
    sampleId: s.optional(s.string()),
    subjectId: s.optional(s.string()),
    generatedFrom: s.optional(s.string()),
    creationType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
