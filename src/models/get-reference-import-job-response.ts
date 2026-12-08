import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importReferenceSourceItemSchema,
  type ImportReferenceSourceItem,
} from "./import-reference-source-item.js";

export type GetReferenceImportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The job's reference store ID. */
  referenceStoreId: string;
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
  sources: ImportReferenceSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReferenceImportJobResponseSchema: Schema<GetReferenceImportJobResponse> =
  s.object<GetReferenceImportJobResponse>(
    {
      id: s.string(),
      referenceStoreId: s.string(),
      roleArn: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      creationTime: s.string(),
      completionTime: s.optional(s.string()),
      sources: s.array(s.lazy(() => importReferenceSourceItemSchema)),
    },
    { additionalProperties: s.json() },
  );
