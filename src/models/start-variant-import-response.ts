import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartVariantImportResponse = {
  /** The job's ID. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startVariantImportResponseSchema: Schema<StartVariantImportResponse> =
  s.object<StartVariantImportResponse>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
