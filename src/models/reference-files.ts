import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileInformationSchema, type FileInformation } from "./file-information.js";

export type ReferenceFiles = {
  source?: FileInformation;
  index?: FileInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceFilesSchema: Schema<ReferenceFiles> = s.object<ReferenceFiles>(
  {
    source: s.optional(s.lazy(() => fileInformationSchema)),
    index: s.optional(s.lazy(() => fileInformationSchema)),
  },
  { additionalProperties: s.json() },
);
