import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceFilesSchema, type SourceFiles } from "./source-files.js";

export type ImportReadSetSourceItem = {
  sourceFiles: SourceFiles;
  /** The source's file type. */
  sourceFileType: string;
  /** The source's status. */
  status: string;
  /** The source's status message. */
  statusMessage?: string;
  /** The source's subject ID. */
  subjectId: string;
  /** The source's sample ID. */
  sampleId: string;
  /** Where the source originated. */
  generatedFrom?: string;
  /** The source's genome reference ARN. */
  referenceArn?: string;
  /** The source's name. */
  name?: string;
  /** The source's description. */
  description?: string;
  /** The source's tags. */
  tags?: Record<string, string>;
  /** The source's read set ID. */
  readSetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importReadSetSourceItemSchema: Schema<ImportReadSetSourceItem> =
  s.object<ImportReadSetSourceItem>(
    {
      sourceFiles: sourceFilesSchema,
      sourceFileType: s.string(),
      status: s.string(),
      statusMessage: s.optional(s.string()),
      subjectId: s.string(),
      sampleId: s.string(),
      generatedFrom: s.optional(s.string()),
      referenceArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      readSetId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
