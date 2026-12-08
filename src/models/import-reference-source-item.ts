import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportReferenceSourceItem = {
  /** The source file's location in Amazon S3. */
  sourceFile?: string;
  /** The source's status. */
  status: string;
  /** The source's status message. */
  statusMessage?: string;
  /** The source's name. */
  name?: string;
  /** The source's description. */
  description?: string;
  /** The source's tags. */
  tags?: Record<string, string>;
  /** The source's reference ID. */
  referenceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importReferenceSourceItemSchema: Schema<ImportReferenceSourceItem> =
  s.object<ImportReferenceSourceItem>(
    {
      sourceFile: s.optional(s.string()),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      referenceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
