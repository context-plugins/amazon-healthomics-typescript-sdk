import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReadSetExportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The read set's sequence store ID. */
  sequenceStoreId: string;
  /** The job's output location. */
  destination: string;
  /** The job's status. */
  status: string;
  /** When the job was created. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReadSetExportJobResponseSchema: Schema<StartReadSetExportJobResponse> =
  s.object<StartReadSetExportJobResponse>(
    {
      id: s.string(),
      sequenceStoreId: s.string(),
      destination: s.string(),
      status: s.string(),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
