import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionDeleteError = {
  /** The name given to an annotation store version. */
  versionName: string;
  /** The message explaining the error in annotation store deletion. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionDeleteErrorSchema: Schema<VersionDeleteError> = s.object<VersionDeleteError>(
  {
    versionName: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
