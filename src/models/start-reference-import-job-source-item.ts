import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReferenceImportJobSourceItem = {
  /** The source file's location in Amazon S3. */
  sourceFile: string;
  /** The source's name. */
  name: string;
  /** The source's description. */
  description?: string;
  /** The source's tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReferenceImportJobSourceItemSchema: Schema<StartReferenceImportJobSourceItem> =
  s.object<StartReferenceImportJobSourceItem>(
    {
      sourceFile: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
