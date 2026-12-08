import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activateReadSetFilterSchema, type ActivateReadSetFilter } from "./activate-read-set-filter.js";

export type SequencestoreActivationjobsRequest = {
  filter?: ActivateReadSetFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreActivationjobsRequestSchema: Schema<SequencestoreActivationjobsRequest> =
  s.object<SequencestoreActivationjobsRequest>(
    {
      filter: s.optional(s.lazy(() => activateReadSetFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
