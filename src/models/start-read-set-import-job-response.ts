import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReadSetImportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The read set's sequence store ID. */
  sequenceStoreId: string;
  /** The job's service role ARN. */
  roleArn: string;
  /** The job's status. */
  status: string;
  /** When the job was created. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReadSetImportJobResponseSchema: Schema<StartReadSetImportJobResponse> =
  s.object<StartReadSetImportJobResponse>(
    {
      id: s.string(),
      sequenceStoreId: s.string(),
      roleArn: s.string(),
      status: s.string(),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
