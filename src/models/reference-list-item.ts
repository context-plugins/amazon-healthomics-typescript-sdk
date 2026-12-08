import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReferenceListItem = {
  /** The reference's ID. */
  id: string;
  /** The reference's ARN. */
  arn: string;
  /** The reference's store ID. */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceListItemSchema: Schema<ReferenceListItem> = s.object<ReferenceListItem>(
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
  },
  { additionalProperties: s.json() },
);
