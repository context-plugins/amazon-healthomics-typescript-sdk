import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readSetS3AccessSchema, type ReadSetS3Access } from "./read-set-s3-access.js";

export type FileInformation = {
  /** The file's total parts. */
  totalParts?: number;
  /** The file's part size. */
  partSize?: number;
  /** The file's content length. */
  contentLength?: number;
  s3Access?: ReadSetS3Access;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileInformationSchema: Schema<FileInformation> = s.object<FileInformation>(
  {
    totalParts: s.optional(s.int()),
    partSize: s.optional(s.int()),
    contentLength: s.optional(s.int()),
    s3Access: s.optional(s.lazy(() => readSetS3AccessSchema)),
  },
  { additionalProperties: s.json() },
);
