import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceFilesSchema, type ReferenceFiles } from "./reference-files.js";

export type GetReferenceMetadataResponse = {
  /** The reference's ID. */
  id: string;
  /** The reference's ARN. */
  arn: string;
  /** The reference's reference store ID. */
  referenceStoreId: string;
  /** The reference's MD5 checksum. */
  md5: string;
  /** The reference's status. */
  status?: string;
  /** The reference's name. */
  name?: string;
  /** The reference's description. */
  description?: string;
  /** When the reference was created. */
  creationTime: string;
  /** When the reference was updated. */
  updateTime: string;
  files?: ReferenceFiles;
  /** The reference's creation type. */
  creationType?: string;
  /** The reference's creation job ID. */
  creationJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReferenceMetadataResponseSchema: Schema<GetReferenceMetadataResponse> =
  s.object<GetReferenceMetadataResponse>(
    {
      id: s.string(),
      arn: s.string(),
      referenceStoreId: s.string(),
      md5: s.string(),
      status: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      creationTime: s.string(),
      updateTime: s.string(),
      files: s.optional(s.lazy(() => referenceFilesSchema)),
      creationType: s.optional(s.string()),
      creationJobId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
