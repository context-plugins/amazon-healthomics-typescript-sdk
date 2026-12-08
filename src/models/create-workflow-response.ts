import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkflowResponse = {
  /** The workflow's ARN. */
  arn?: string;
  /** The workflow's ID. */
  id?: string;
  /** The workflow's status. */
  status?: string;
  /** The workflow's tags. */
  tags?: Record<string, string>;
  /** The universally unique identifier (UUID) value for this workflow. */
  uuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkflowResponseSchema: Schema<CreateWorkflowResponse> = s.object<CreateWorkflowResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    uuid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
