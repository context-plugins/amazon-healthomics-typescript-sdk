import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRunGroupResponse = {
  /** The group's ARN. */
  arn?: string;
  /** The group's ID. */
  id?: string;
  /** Tags for the run group. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRunGroupResponseSchema: Schema<CreateRunGroupResponse> = s.object<CreateRunGroupResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
