import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowListItem = {
  /** The workflow's ARN. */
  arn?: string;
  /** The workflow's ID. */
  id?: string;
  /** The workflow's name. */
  name?: string;
  /** The workflow's status. */
  status?: string;
  /** The workflow's type. */
  type?: string;
  /** The workflow's digest. */
  digest?: string;
  /** When the workflow was created. */
  creationTime?: Date;
  /**
   * Any metadata available for workflow. The information listed may vary depending on the workflow,
   * and there may also be no metadata to return.
   */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowListItemSchema: Schema<WorkflowListItem> = s.object<WorkflowListItem>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    type: s.optional(s.string()),
    digest: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
