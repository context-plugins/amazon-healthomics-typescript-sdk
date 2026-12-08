import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";
import { storeOptionsSchema, type StoreOptions } from "./store-options.js";

export type GetAnnotationStoreResponse = {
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
  /** Exactly one member is set. */
  storeOptions?: StoreOptions;
  /** The store's annotation file format. */
  storeFormat?: string;
  /** A status message. */
  statusMessage: string;
  /** The store's size in bytes. */
  storeSizeBytes: number;
  /** An integer indicating how many versions of an annotation store exist. */
  numVersions: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnnotationStoreResponseSchema: Schema<GetAnnotationStoreResponse> =
  s.object<GetAnnotationStoreResponse>(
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
      storeOptions: s.optional(s.lazy(() => storeOptionsSchema)),
      storeFormat: s.optional(s.string()),
      statusMessage: s.string(),
      storeSizeBytes: s.int(),
      numVersions: s.int(),
    },
    { additionalProperties: s.json() },
  );
