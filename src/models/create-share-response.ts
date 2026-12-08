import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateShareResponse = {
  /** The ID that HealthOmics generates for the share. */
  shareId?: string;
  /** The status of the share. */
  status?: string;
  /** The name of the share. */
  shareName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createShareResponseSchema: Schema<CreateShareResponse> = s.object<CreateShareResponse>(
  {
    shareId: s.optional(s.string()),
    status: s.optional(s.string()),
    shareName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
