import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateReadSetFilter = {
  /** The filter's status. */
  status?: string;
  /** The filter's start date. */
  createdAfter?: string;
  /** The filter's end date. */
  createdBefore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateReadSetFilterSchema: Schema<ActivateReadSetFilter> = s.object<ActivateReadSetFilter>(
  {
    status: s.optional(s.string()),
    createdAfter: s.optional(s.string()),
    createdBefore: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
