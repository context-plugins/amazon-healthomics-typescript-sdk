import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowVersionListItem = {
  /** ARN of the workflow version. */
  arn?: string;
  /** The workflow's ID. */
  workflowId?: string;
  /** The name of the workflow version. */
  versionName?: string;
  /** The description of the workflow version. */
  description?: string;
  /** The status of the workflow version. */
  status?: string;
  /** The type of the workflow version. */
  type?: string;
  /** The digist of the workflow version. */
  digest?: string;
  /** The creation time of the workflow version. */
  creationTime?: Date;
  /** Metadata for the workflow version. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowVersionListItemSchema: Schema<WorkflowVersionListItem> =
  s.object<WorkflowVersionListItem>(
    {
      arn: s.optional(s.string()),
      workflowId: s.optional(s.string()),
      versionName: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.string()),
      type: s.optional(s.string()),
      digest: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      metadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
