import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";
import { storeOptionsSchema, type StoreOptions } from "./store-options.js";

export type CreateAnnotationStoreResponse = {
  /** The store's ID. */
  id: string;
  /** Exactly one member is set. */
  reference?: ReferenceItem;
  /** The annotation file format of the store. */
  storeFormat?: string;
  /** Exactly one member is set. */
  storeOptions?: StoreOptions;
  /** The store's status. */
  status: string;
  /** The store's name. */
  name: string;
  /** The name given to an annotation store version to distinguish it from other versions. */
  versionName: string;
  /** When the store was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnnotationStoreResponseSchema: Schema<CreateAnnotationStoreResponse> =
  s.object<CreateAnnotationStoreResponse>(
    {
      id: s.string(),
      reference: s.optional(s.lazy(() => referenceItemSchema)),
      storeFormat: s.optional(s.string()),
      storeOptions: s.optional(s.lazy(() => storeOptionsSchema)),
      status: s.string(),
      name: s.string(),
      versionName: s.string(),
      creationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
