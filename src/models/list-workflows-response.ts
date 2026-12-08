import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowListItemSchema, type WorkflowListItem } from "./workflow-list-item.js";

export type ListWorkflowsResponse = {
  /** A list of workflow items. */
  items?: WorkflowListItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowsResponseSchema: Schema<ListWorkflowsResponse> = s.object<ListWorkflowsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => workflowListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
