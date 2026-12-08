import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type VariantStoreRequest = {
  /** Exactly one member is set. */
  reference: ReferenceItem;
  /** A name for the store. */
  name?: string;
  /** A description for the store. */
  description?: string;
  /** Tags for the store. */
  tags?: Record<string, string>;
  sseConfig?: SseConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantStoreRequestSchema: Schema<VariantStoreRequest> = s.object<VariantStoreRequest>(
  {
    reference: referenceItemSchema,
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
  },
  { additionalProperties: s.json() },
);
