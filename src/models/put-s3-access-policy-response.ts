import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storeTypeSchema, type StoreType } from "./store-type.js";

export type PutS3AccessPolicyResponse = {
  /** The S3 access point ARN that now has the access policy. */
  s3AccessPointArn?: string;
  /** The Amazon Web Services-generated Sequence Store or Reference Store ID. */
  storeId?: string;
  /** The type of store associated with the access point. */
  storeType?: StoreType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putS3AccessPolicyResponseSchema: Schema<PutS3AccessPolicyResponse> =
  s.object<PutS3AccessPolicyResponse>(
    {
      s3AccessPointArn: s.optional(s.string()),
      storeId: s.optional(s.string()),
      storeType: s.optional(s.lazy(() => storeTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
