import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportReadSetJobItem = {
  /** The job's ID. */
  id: string;
  /** The job's sequence store ID. */
  sequenceStoreId: string;
  /** The job's service role ARN. */
  roleArn: string;
  /** The job's status. */
  status: string;
  /** When the job was created. */
  creationTime: string;
  /** When the job completed. */
  completionTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importReadSetJobItemSchema: Schema<ImportReadSetJobItem> = s.object<ImportReadSetJobItem>(
  {
    id: s.string(),
    sequenceStoreId: s.string(),
    roleArn: s.string(),
    status: s.string(),
    creationTime: s.string(),
    completionTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
