import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVariantStoreResponse = {
  /** The store's status. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVariantStoreResponseSchema: Schema<DeleteVariantStoreResponse> =
  s.object<DeleteVariantStoreResponse>(
    {
      status: s.string(),
    },
    { additionalProperties: s.json() },
  );
