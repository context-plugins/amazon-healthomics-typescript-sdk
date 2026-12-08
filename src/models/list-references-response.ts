import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceListItemSchema, type ReferenceListItem } from "./reference-list-item.js";

export type ListReferencesResponse = {
  /** A pagination token that's included if more results are available. */
  nextToken?: string;
  /** A list of references. */
  references: ReferenceListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReferencesResponseSchema: Schema<ListReferencesResponse> = s.object<ListReferencesResponse>(
  {
    nextToken: s.optional(s.string()),
    references: s.array(s.lazy(() => referenceListItemSchema)),
  },
  { additionalProperties: s.json() },
);
