import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptShareResponse = {
  /** The status of the resource share. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptShareResponseSchema: Schema<AcceptShareResponse> = s.object<AcceptShareResponse>(
  {
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
