import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RangeNotSatisfiableExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeNotSatisfiableExceptionErrorSchema: Schema<RangeNotSatisfiableExceptionError> =
  s.object<RangeNotSatisfiableExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
