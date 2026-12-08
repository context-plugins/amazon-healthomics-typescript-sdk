import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportReadSetSchema, type ExportReadSet } from "./export-read-set.js";

export type SequencestoreExportjobRequest = {
  /** A location for exported files in Amazon S3. */
  destination: string;
  /** A service role for the job. */
  roleArn: string;
  /** To ensure that jobs don't run multiple times, specify a unique token for each job. */
  clientToken?: string;
  /** The job's source files. */
  sources: ExportReadSet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreExportjobRequestSchema: Schema<SequencestoreExportjobRequest> =
  s.object<SequencestoreExportjobRequest>(
    {
      destination: s.string(),
      roleArn: s.string(),
      clientToken: s.optional(s.string()),
      sources: s.array(s.lazy(() => exportReadSetSchema)),
    },
    { additionalProperties: s.json() },
  );
