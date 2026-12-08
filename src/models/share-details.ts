import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ShareDetails = {
  /** The ID of the resource share. */
  shareId?: string;
  /** The Arn of the shared resource. */
  resourceArn?: string;
  /** The ID of the shared resource. */
  resourceId?: string;
  /** The principal subscriber is the account that is sharing the resource. */
  principalSubscriber?: string;
  /** The account ID for the data owner. The owner creates the resource share. */
  ownerId?: string;
  /** The status of the share. */
  status?: string;
  /**
   * The status message for a resource share. It provides additional details about the share status.
   */
  statusMessage?: string;
  /** The name of the resource share. */
  shareName?: string;
  /** The timestamp of when the resource share was created. */
  creationTime?: Date;
  /** The timestamp of the resource share update. */
  updateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareDetailsSchema: Schema<ShareDetails> = s.object<ShareDetails>(
  {
    shareId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    principalSubscriber: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    shareName: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    updateTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
