import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type CreateReferenceStoreResponse = {
  /** The store's ID. */
  id: string;
  /** The store's ARN. */
  arn: string;
  /** The store's name. */
  name?: string;
  /** The store's description. */
  description?: string;
  sseConfig?: SseConfig;
  /** When the store was created. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReferenceStoreResponseSchema: Schema<CreateReferenceStoreResponse> =
  s.object<CreateReferenceStoreResponse>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
