import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";
import { storeOptionsSchema, type StoreOptions } from "./store-options.js";

export type AnnotationStoreRequest = {
  /** Exactly one member is set. */
  reference?: ReferenceItem;
  /** A name for the store. */
  name?: string;
  /** A description for the store. */
  description?: string;
  /** Tags for the store. */
  tags?: Record<string, string>;
  /** The name given to an annotation store version to distinguish it from other versions. */
  versionName?: string;
  sseConfig?: SseConfig;
  /** The annotation file format of the store. */
  storeFormat: string;
  /** Exactly one member is set. */
  storeOptions?: StoreOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationStoreRequestSchema: Schema<AnnotationStoreRequest> = s.object<AnnotationStoreRequest>(
  {
    reference: s.optional(s.lazy(() => referenceItemSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    versionName: s.optional(s.string()),
    sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
    storeFormat: s.string(),
    storeOptions: s.optional(s.lazy(() => storeOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
