import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startReferenceImportJobSourceItemSchema,
  type StartReferenceImportJobSourceItem,
} from "./start-reference-import-job-source-item.js";

export type ReferencestoreImportjobRequest = {
  /** A service role for the job. */
  roleArn: string;
  /** To ensure that jobs don't run multiple times, specify a unique token for each job. */
  clientToken?: string;
  /** The job's source files. */
  sources: StartReferenceImportJobSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencestoreImportjobRequestSchema: Schema<ReferencestoreImportjobRequest> =
  s.object<ReferencestoreImportjobRequest>(
    {
      roleArn: s.string(),
      clientToken: s.optional(s.string()),
      sources: s.array(s.lazy(() => startReferenceImportJobSourceItemSchema)),
    },
    { additionalProperties: s.json() },
  );
