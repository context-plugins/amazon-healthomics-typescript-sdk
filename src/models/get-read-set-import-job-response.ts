import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importReadSetSourceItemSchema,
  type ImportReadSetSourceItem,
} from "./import-read-set-source-item.js";

export type GetReadSetImportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The job's sequence store ID. */
  sequenceStoreId: string;
  /** The job's service role ARN. */
  roleArn: string;
  /** The job's status. */
  status: string;
  /** The job's status message. */
  statusMessage?: string;
  /** When the job was created. */
  creationTime: string;
  /** When the job completed. */
  completionTime?: string;
  /** The job's source files. */
  sources: ImportReadSetSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReadSetImportJobResponseSchema: Schema<GetReadSetImportJobResponse> =
  s.object<GetReadSetImportJobResponse>(
    {
      id: s.string(),
      sequenceStoreId: s.string(),
      roleArn: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      creationTime: s.string(),
      completionTime: s.optional(s.string()),
      sources: s.array(s.lazy(() => importReadSetSourceItemSchema)),
    },
    { additionalProperties: s.json() },
  );
