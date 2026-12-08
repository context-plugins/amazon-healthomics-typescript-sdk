import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateReadSetSourceItem = {
  /** The source's read set ID. */
  readSetId: string;
  /** The source's status. */
  status: string;
  /** The source's status message. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateReadSetSourceItemSchema: Schema<ActivateReadSetSourceItem> =
  s.object<ActivateReadSetSourceItem>(
    {
      readSetId: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
