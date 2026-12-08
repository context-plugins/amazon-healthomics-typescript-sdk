import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";

export type UpdateVariantStoreResponse = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVariantStoreResponseSchema: Schema<UpdateVariantStoreResponse> =
  s.object<UpdateVariantStoreResponse>(
    {
      id: s.string(),
      reference: referenceItemSchema,
      status: s.string(),
      name: s.string(),
      description: s.string(),
      creationTime: s.dateTime(),
      updateTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
