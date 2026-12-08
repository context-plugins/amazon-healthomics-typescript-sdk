import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportReadSetDetailSchema, type ExportReadSetDetail } from "./export-read-set-detail.js";

export type GetReadSetExportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The job's sequence store ID. */
  sequenceStoreId: string;
  /** The job's destination in Amazon S3. */
  destination: string;
  /** The job's status. */
  status: string;
  /** The job's status message. */
  statusMessage?: string;
  /** When the job was created. */
  creationTime: string;
  /** When the job completed. */
  completionTime?: string;
  /** The job's read sets. */
  readSets?: ExportReadSetDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReadSetExportJobResponseSchema: Schema<GetReadSetExportJobResponse> =
  s.object<GetReadSetExportJobResponse>(
    {
      id: s.string(),
      sequenceStoreId: s.string(),
      destination: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      creationTime: s.string(),
      completionTime: s.optional(s.string()),
      readSets: s.optional(s.array(s.lazy(() => exportReadSetDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
