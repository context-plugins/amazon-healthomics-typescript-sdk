import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SseConfig = {
  /** The encryption type. */
  type: string;
  /** An encryption key ARN. */
  keyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sseConfigSchema: Schema<SseConfig> = s.object<SseConfig>(
  {
    type: s.string(),
    keyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
