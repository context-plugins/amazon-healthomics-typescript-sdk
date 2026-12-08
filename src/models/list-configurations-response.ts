import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationListItemSchema, type ConfigurationListItem } from "./configuration-list-item.js";

export type ListConfigurationsResponse = {
  /** List of configuration items. */
  items?: ConfigurationListItem[];
  /** Token for retrieving next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationsResponseSchema: Schema<ListConfigurationsResponse> =
  s.object<ListConfigurationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => configurationListItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
