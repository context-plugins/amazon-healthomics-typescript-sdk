import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadOptions = {
  /** The file's field separator. */
  sep?: string;
  /** The file's encoding. */
  encoding?: string;
  /** The file's quote character. */
  quote?: string;
  /** Whether all values need to be quoted, or just those that contain quotes. */
  quoteAll?: boolean;
  /** A character for escaping quotes in the file. */
  escape?: string;
  /** Whether quotes need to be escaped in the file. */
  escapeQuotes?: boolean;
  /** The file's comment character. */
  comment?: string;
  /** Whether the file has a header row. */
  header?: boolean;
  /** A line separator for the file. */
  lineSep?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readOptionsSchema: Schema<ReadOptions> = s.object<ReadOptions>(
  {
    sep: s.optional(s.string()),
    encoding: s.optional(s.string()),
    quote: s.optional(s.string()),
    quoteAll: s.optional(s.boolean()),
    escape: s.optional(s.string()),
    escapeQuotes: s.optional(s.boolean()),
    comment: s.optional(s.string()),
    header: s.optional(s.boolean()),
    lineSep: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
