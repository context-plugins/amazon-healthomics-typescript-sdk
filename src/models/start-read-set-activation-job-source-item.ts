import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReadSetActivationJobSourceItem = {
  /** The source's read set ID. */
  readSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReadSetActivationJobSourceItemSchema: Schema<StartReadSetActivationJobSourceItem> =
  s.object<StartReadSetActivationJobSourceItem>(
    {
      readSetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
