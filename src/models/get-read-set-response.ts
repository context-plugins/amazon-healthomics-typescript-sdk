import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetReadSetResponse = {
  /** The read set file payload. */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReadSetResponseSchema: Schema<GetReadSetResponse> = s.object<GetReadSetResponse>(
  {
    payload: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
