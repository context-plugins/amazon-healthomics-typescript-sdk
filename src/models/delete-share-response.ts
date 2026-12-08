import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteShareResponse = {
  /** The status of the share being deleted. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteShareResponseSchema: Schema<DeleteShareResponse> = s.object<DeleteShareResponse>(
  {
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
