import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { storeOptionsSchema, type StoreOptions } from "./store-options.js";

export type UpdateAnnotationStoreResponse = {
  /** The store's ID. */
  id: string;
  /** Exactly one member is set. */
  reference: ReferenceItem;
  /** The store's status. */
  status: string;
  /** The store's name. */
  name: string;
  /** The store's description. */
  description: string;
  /** When the store was created. */
  creationTime: Date;
  /** When the store was updated. */
  updateTime: Date;
  /** Exactly one member is set. */
  storeOptions?: StoreOptions;
  /** The annotation file format of the store. */
  storeFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnnotationStoreResponseSchema: Schema<UpdateAnnotationStoreResponse> =
  s.object<UpdateAnnotationStoreResponse>(
    {
      id: s.string(),
      reference: referenceItemSchema,
      status: s.string(),
      name: s.string(),
      description: s.string(),
      creationTime: s.dateTime(),
      updateTime: s.dateTime(),
      storeOptions: s.optional(s.lazy(() => storeOptionsSchema)),
      storeFormat: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
