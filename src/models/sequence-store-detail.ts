import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseConfigSchema, type SseConfig } from "./sse-config.js";

export type SequenceStoreDetail = {
  /** The store's ARN. */
  arn: string;
  /** The store's ID. */
  id: string;
  /** The store's name. */
  name?: string;
  /** The store's description. */
  description?: string;
  sseConfig?: SseConfig;
  /** When the store was created. */
  creationTime: string;
  /** An S3 location that is used to store files that have failed a direct upload. */
  fallbackLocation?: string;
  /** The algorithm family of the ETag. */
  eTagAlgorithmFamily?: string;
  /** Status of the sequence store. */
  status?: string;
  /** The status message of the sequence store. */
  statusMessage?: string;
  /** The last-updated time of the Sequence Store. */
  updateTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceStoreDetailSchema: Schema<SequenceStoreDetail> = s.object<SequenceStoreDetail>(
  {
    arn: s.string(),
    id: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    sseConfig: s.optional(s.lazy(() => sseConfigSchema)),
    creationTime: s.string(),
    fallbackLocation: s.optional(s.string()),
    eTagAlgorithmFamily: s.optional(s.string()),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    updateTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
