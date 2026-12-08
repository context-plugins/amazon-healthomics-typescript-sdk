import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartRunBatchResponse = {
  /** The identifier portion of the run batch ARN. */
  id?: string;
  /** The unique ARN of the run batch. */
  arn?: string;
  /** The initial status of the run batch. Returns CREATING while the batch is being initialized. */
  status?: string;
  /** The universally unique identifier (UUID) for the run batch. */
  uuid?: string;
  /** Amazon Web Services tags associated with the run batch. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRunBatchResponseSchema: Schema<StartRunBatchResponse> = s.object<StartRunBatchResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    status: s.optional(s.string()),
    uuid: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
