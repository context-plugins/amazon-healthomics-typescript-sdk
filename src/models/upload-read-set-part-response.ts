import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UploadReadSetPartResponse = {
  /** An identifier used to confirm that parts are being added to the intended upload. */
  checksum: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadReadSetPartResponseSchema: Schema<UploadReadSetPartResponse> =
  s.object<UploadReadSetPartResponse>(
    {
      checksum: s.string(),
    },
    { additionalProperties: s.json() },
  );
