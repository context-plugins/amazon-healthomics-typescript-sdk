import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetReferenceResponse = {
  /** The reference file payload. */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReferenceResponseSchema: Schema<GetReferenceResponse> = s.object<GetReferenceResponse>(
  {
    payload: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
