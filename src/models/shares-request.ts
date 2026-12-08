import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type SharesRequest = {
  /** The account that owns the resource shares. */
  resourceOwner: string;
  filter?: Filter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharesRequestSchema: Schema<SharesRequest> = s.object<SharesRequest>(
  {
    resourceOwner: s.string(),
    filter: s.optional(s.lazy(() => filterSchema)),
  },
  { additionalProperties: s.json() },
);
