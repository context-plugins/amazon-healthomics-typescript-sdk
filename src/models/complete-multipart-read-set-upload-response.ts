import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompleteMultipartReadSetUploadResponse = {
  /** The read set ID created for an uploaded read set. */
  readSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeMultipartReadSetUploadResponseSchema: Schema<CompleteMultipartReadSetUploadResponse> =
  s.object<CompleteMultipartReadSetUploadResponse>(
    {
      readSetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
