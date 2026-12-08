import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowVersionListItemSchema, type WorkflowVersionListItem } from "./workflow-version-list-item.js";

export type ListWorkflowVersionsResponse = {
  /** A list of workflow version items. */
  items?: WorkflowVersionListItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowVersionsResponseSchema: Schema<ListWorkflowVersionsResponse> =
  s.object<ListWorkflowVersionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => workflowVersionListItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
