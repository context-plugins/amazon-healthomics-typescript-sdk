import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkflowVersionResponse = {
  /** ARN of the workflow version. */
  arn?: string;
  /** The workflow's ID. */
  workflowId?: string;
  /** The workflow version name. */
  versionName?: string;
  /** The workflow version status. */
  status?: string;
  /** The workflow version's tags. */
  tags?: Record<string, string>;
  /** The universally unique identifier (UUID) value for this workflow version. */
  uuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkflowVersionResponseSchema: Schema<CreateWorkflowVersionResponse> =
  s.object<CreateWorkflowVersionResponse>(
    {
      arn: s.optional(s.string()),
      workflowId: s.optional(s.string()),
      versionName: s.optional(s.string()),
      status: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      uuid: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
