import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceItemSchema, type ReferenceItem } from "./reference-item.js";

export type CreateVariantStoreResponse = {
  /** The store's ID. */
  id: string;
  /** Exactly one member is set. */
  reference?: ReferenceItem;
  /** The store's status. */
  status: string;
  /** The store's name. */
  name: string;
  /** When the store was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVariantStoreResponseSchema: Schema<CreateVariantStoreResponse> =
  s.object<CreateVariantStoreResponse>(
    {
      id: s.string(),
      reference: s.optional(s.lazy(() => referenceItemSchema)),
      status: s.string(),
      name: s.string(),
      creationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
