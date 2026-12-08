import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileInformationSchema, type FileInformation } from "./file-information.js";

export type ReadSetFiles = {
  source1?: FileInformation;
  source2?: FileInformation;
  index?: FileInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readSetFilesSchema: Schema<ReadSetFiles> = s.object<ReadSetFiles>(
  {
    source1: s.optional(s.lazy(() => fileInformationSchema)),
    source2: s.optional(s.lazy(() => fileInformationSchema)),
    index: s.optional(s.lazy(() => fileInformationSchema)),
  },
  { additionalProperties: s.json() },
);
