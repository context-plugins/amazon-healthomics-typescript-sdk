import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAnnotationImportResponse = {
  /** The job's ID. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAnnotationImportResponseSchema: Schema<StartAnnotationImportResponse> =
  s.object<StartAnnotationImportResponse>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
