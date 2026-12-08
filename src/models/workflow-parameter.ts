import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowParameter = {
  /** The parameter's description. */
  description?: string;
  /** Whether the parameter is optional. */
  optional?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowParameterSchema: Schema<WorkflowParameter> = s.object<WorkflowParameter>(
  {
    description: s.optional(s.string()),
    optional: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
