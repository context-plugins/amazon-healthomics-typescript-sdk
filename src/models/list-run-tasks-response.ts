import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskListItemSchema, type TaskListItem } from "./task-list-item.js";

export type ListRunTasksResponse = {
  /** A list of tasks. */
  items?: TaskListItem[];
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunTasksResponseSchema: Schema<ListRunTasksResponse> = s.object<ListRunTasksResponse>(
  {
    items: s.optional(s.array(s.lazy(() => taskListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
