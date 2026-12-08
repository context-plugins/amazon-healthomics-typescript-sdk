import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReferenceImportJobResponse = {
  /** The job's ID. */
  id: string;
  /** The job's reference store ID. */
  referenceStoreId: string;
  /** The job's service role ARN. */
  roleArn: string;
  /** The job's status. */
  status: string;
  /** When the job was created. */
  creationTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReferenceImportJobResponseSchema: Schema<StartReferenceImportJobResponse> =
  s.object<StartReferenceImportJobResponse>(
    {
      id: s.string(),
      referenceStoreId: s.string(),
      roleArn: s.string(),
      status: s.string(),
      creationTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
