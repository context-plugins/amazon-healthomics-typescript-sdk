import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type ReferencestoreRequest = {
  /** A name for the store. */
  name: string;
  /** A description for the store. */
  description?: string;
  sseConfig?: SseConfig;
  /** Tags for the store. */
  tags?: Record<string, string>;
  /** To ensure that requests don't run multiple times, specify a unique token for each request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencestoreRequestSchema: Schema<ReferencestoreRequest> = s.object<ReferencestoreRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
