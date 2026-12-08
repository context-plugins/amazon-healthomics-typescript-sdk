import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activateReadSetSourceItemSchema,
  type ActivateReadSetSourceItem,
} from "./activate-read-set-source-item.js";

export type GetReadSetActivationJobResponse = {
  /** The job's ID. */
  id: string;
  /** The job's sequence store ID. */
  sequenceStoreId: string;
  /** The job's status. */
  status: string;
  /** The job's status message. */
  statusMessage?: string;
  /** When the job was created. */
  creationTime: string;
  /** When the job completed. */
  completionTime?: string;
  /** The job's source files. */
  sources?: ActivateReadSetSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReadSetActivationJobResponseSchema: Schema<GetReadSetActivationJobResponse> =
  s.object<GetReadSetActivationJobResponse>(
    {
      id: s.string(),
      sequenceStoreId: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      creationTime: s.string(),
      completionTime: s.optional(s.string()),
      sources: s.optional(s.array(s.lazy(() => activateReadSetSourceItemSchema))),
    },
    { additionalProperties: s.json() },
  );
