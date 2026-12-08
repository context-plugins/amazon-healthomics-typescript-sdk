import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storeTypeSchema, type StoreType } from "./store-type.js";

export type GetS3AccessPolicyResponse = {
  /** The S3 access point ARN that has the access policy. */
  s3AccessPointArn?: string;
  /** The Amazon Web Services-generated Sequence Store or Reference Store ID. */
  storeId?: string;
  /** The type of store associated with the access point. */
  storeType?: StoreType;
  /** The time when the policy was last updated. */
  updateTime?: string;
  /** The current resource policy that controls S3 access on the store. */
  s3AccessPolicy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getS3AccessPolicyResponseSchema: Schema<GetS3AccessPolicyResponse> =
  s.object<GetS3AccessPolicyResponse>(
    {
      s3AccessPointArn: s.optional(s.string()),
      storeId: s.optional(s.string()),
      storeType: s.optional(s.lazy(() => storeTypeSchema)),
      updateTime: s.optional(s.string()),
      s3AccessPolicy: s.string(),
    },
    { additionalProperties: s.json() },
  );
