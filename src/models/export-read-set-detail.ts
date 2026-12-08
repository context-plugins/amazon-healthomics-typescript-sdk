import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportReadSetDetail = {
  /** The set's ID. */
  id: string;
  /** The set's status. */
  status: string;
  /** The set's status message. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportReadSetDetailSchema: Schema<ExportReadSetDetail> = s.object<ExportReadSetDetail>(
  {
    id: s.string(),
    status: s.string(),
    statusMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
