import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ShareRequest = {
  /** The ARN of the resource to be shared. */
  resourceArn: string;
  /** The principal subscriber is the account being offered shared access to the resource. */
  principalSubscriber: string;
  /** A name that the owner defines for the share. */
  shareName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareRequestSchema: Schema<ShareRequest> = s.object<ShareRequest>(
  {
    resourceArn: s.string(),
    principalSubscriber: s.string(),
    shareName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
