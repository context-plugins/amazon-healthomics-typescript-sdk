import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type GetVariantStoreResponse = {
  /** The store's ID. */
  id: string;
  /** Exactly one member is set. */
  reference: ReferenceItem;
  /** The store's status. */
  status: string;
  /** The store's ARN. */
  storeArn: string;
  /** The store's name. */
  name: string;
  /** The store's description. */
  description: string;
  sseConfig: SseConfig;
  /** When the store was created. */
  creationTime: Date;
  /** When the store was updated. */
  updateTime: Date;
  /** The store's tags. */
  tags: Record<string, string>;
  /** The store's status message. */
  statusMessage: string;
  /** The store's size in bytes. */
  storeSizeBytes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVariantStoreResponseSchema: Schema<GetVariantStoreResponse> =
  s.object<GetVariantStoreResponse>(
    {
      id: s.string(),
      reference: referenceItemSchema,
      status: s.string(),
      storeArn: s.string(),
      name: s.string(),
      description: s.string(),
      sseConfig: sseConfigSchema,
      creationTime: s.dateTime(),
      updateTime: s.dateTime(),
      tags: s.record(s.string(), s.string()),
      statusMessage: s.string(),
      storeSizeBytes: s.int(),
    },
    { additionalProperties: s.json() },
  );
