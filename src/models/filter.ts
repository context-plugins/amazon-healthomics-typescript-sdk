import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /**
   * Filter based on the Amazon Resource Number (ARN) of the resource. You can specify up to 10
   * values.
   */
  resourceArns?: string[];
  /** Filter based on the resource status. You can specify up to 10 values. */
  status?: string[];
  /** The type of resources to be filtered. You can specify one or more of the resource types. */
  type?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    resourceArns: s.optional(s.array(s.string())),
    status: s.optional(s.array(s.string())),
    type: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
