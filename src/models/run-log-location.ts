import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunLogLocation = {
  /** The log stream ARN for the engine log. */
  engineLogStream?: string;
  /** The log stream ARN for the run log. */
  runLogStream?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runLogLocationSchema: Schema<RunLogLocation> = s.object<RunLogLocation>(
  {
    engineLogStream: s.optional(s.string()),
    runLogStream: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
