import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startReadSetImportJobSourceItemSchema,
  type StartReadSetImportJobSourceItem,
} from "./start-read-set-import-job-source-item.js";

export type SequencestoreImportjobRequest = {
  /** A service role for the job. */
  roleArn: string;
  /** To ensure that jobs don't run multiple times, specify a unique token for each job. */
  clientToken?: string;
  /** The job's source files. */
  sources: StartReadSetImportJobSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreImportjobRequestSchema: Schema<SequencestoreImportjobRequest> =
  s.object<SequencestoreImportjobRequest>(
    {
      roleArn: s.string(),
      clientToken: s.optional(s.string()),
      sources: s.array(s.lazy(() => startReadSetImportJobSourceItemSchema)),
    },
    { additionalProperties: s.json() },
  );
